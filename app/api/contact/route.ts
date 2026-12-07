import { NextResponse } from "next/server";

/**
 * Contact form endpoint. Delivers each brief to Aymen through whichever channel is configured:
 *   - ntfy push (no account): NTFY_TOPIC, a long random topic name. Subscribe to it in the ntfy app.
 *   - email through Resend: RESEND_API_KEY, CONTACT_TO, optional CONTACT_FROM.
 * With neither set it answers 503 and the home form falls back to the visitor's email app.
 * Set these in Vercel → Project → Settings → Environment Variables.
 */

export const runtime = "nodejs";

type Body = {
  kind?: "project" | "role" | "barber";
  salon?: string;
  city?: string;
  contact?: string; // phone, WhatsApp or Instagram (barber form)
  name?: string;
  email?: string;
  type?: string;
  about?: string;
  budget?: string;
  role?: string;
  website?: string; // honeypot: real people never see this field
  startedAt?: number; // when the form was shown, to catch instant bot posts
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // bots: pretend it worked so they don't retry
  if (body.website || (body.startedAt && Date.now() - body.startedAt < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const kind = body.kind === "role" ? "role" : body.kind === "barber" ? "barber" : "project";
  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  if (kind === "barber") {
    const fieldsB: [string, string][] = [
      ["Salon", clean(body.salon, 120)],
      ["Ville", clean(body.city, 120)],
      ["Contact", clean(body.contact, 200)],
    ];
    if (!name || fieldsB.some(([, v]) => !v) || (email && !EMAIL_RE.test(email))) {
      return NextResponse.json({ error: "missing_fields" }, { status: 422 });
    }
    const subject = `Aperçu demandé : ${fieldsB[0][1]} (${fieldsB[1][1]})`;
    const text = [...fieldsB.map(([k, v]) => `${k}: ${v}`), `Prénom: ${name}`, email ? `Email: ${email}` : ""].filter(Boolean).join("\n");
    const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5"><h2>${esc(subject)}</h2><pre style="font:inherit">${esc(text)}</pre></div>`;
    console.log("[contact]", JSON.stringify({ kind, name, email, fieldsB }));
    const out: boolean[] = [];
    const topic = process.env.NTFY_TOPIC;
    if (topic) out.push(await viaNtfy(topic, { name, email: email || "aymen@ziouche.dev", subject, text }));
    const key = process.env.RESEND_API_KEY;
    if (key) out.push(await viaResend(key, { email: email || "aymen@ziouche.dev", subject, text, html }));
    if (!out.length) return NextResponse.json({ error: "not_configured" }, { status: 503 });
    if (!out.some(Boolean)) return NextResponse.json({ error: "send_failed" }, { status: 502 });
    return NextResponse.json({ ok: true });
  }
  const fields: [string, string][] =
    kind === "role"
      ? [["Role", clean(body.role, 3000)]]
      : [
          ["Needs", clean(body.type, 80)],
          ["About it", clean(body.about, 5000)],
          ["Budget", clean(body.budget, 80) || "Not given"],
        ];

  if (!name || !EMAIL_RE.test(email) || fields.some(([, v]) => !v)) {
    return NextResponse.json({ error: "missing_fields" }, { status: 422 });
  }

  const subject = kind === "role" ? `Role for you from ${name}` : `New project from ${name}`;
  const text = [...fields.map(([k, v]) => `${k}: ${v}`), "", `From: ${name} <${email}>`, "Reply to this email to answer them."].join("\n");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#1a1a1a">
<h2 style="margin:0 0 12px">${esc(subject)}</h2>
${fields.map(([k, v]) => `<p style="margin:0 0 10px"><b>${esc(k)}</b><br>${esc(v).replace(/\n/g, "<br>")}</p>`).join("")}
<p style="margin:16px 0 0;color:#666">From ${esc(name)} &lt;${esc(email)}&gt;. Reply to this email to answer them.</p></div>`;

  // a copy in the server logs, so nothing is lost if email delivery fails
  console.log("[contact]", JSON.stringify({ kind, name, email, fields }));

  const delivered: boolean[] = [];
  const topic = process.env.NTFY_TOPIC;
  if (topic) delivered.push(await viaNtfy(topic, { name, email, subject, text }));
  const key = process.env.RESEND_API_KEY;
  if (key) delivered.push(await viaResend(key, { email, subject, text, html }));

  if (!delivered.length) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  if (!delivered.some(Boolean)) return NextResponse.json({ error: "send_failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}

/** Push notification through ntfy.sh. The topic name is the secret: anyone who knows it can read the messages. */
async function viaNtfy(topic: string, m: { name: string; email: string; subject: string; text: string }) {
  const reply = `mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`;
  try {
    const res = await fetch("https://ntfy.sh/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        topic,
        title: m.subject,
        message: m.text,
        tags: ["incoming_envelope"],
        priority: 4,
        click: reply,
        actions: [{ action: "view", label: `Reply to ${m.name}`.slice(0, 40), url: reply }],
      }),
    });
    if (!res.ok) console.error("[contact] ntfy failed", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("[contact] ntfy error", String(e));
    return false;
  }
}

async function viaResend(key: string, m: { email: string; subject: string; text: string; html: string }) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || "aymen@ziouche.dev"],
        reply_to: m.email,
        subject: m.subject,
        text: m.text,
        html: m.html,
      }),
    });
    if (!res.ok) console.error("[contact] resend failed", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("[contact] resend error", String(e));
    return false;
  }
}
