import { NextResponse } from "next/server";

/**
 * Contact form endpoint. Emails the message to Aymen: through Resend when RESEND_API_KEY is set,
 * otherwise through FormSubmit, which needs no account (see viaFormSubmit below).
 *
 * Environment (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY  optional. Without it, messages go through FormSubmit.
 *   CONTACT_TO      where messages go. With Resend's test sender this must be the address the Resend account was made with.
 *   CONTACT_FROM    optional sender, e.g. "Portfolio <hello@ziouche.dev>" once ziouche.dev is verified in Resend.
 */

export const runtime = "nodejs";

type Body = {
  kind?: "project" | "role";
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

  const kind = body.kind === "role" ? "role" : "project";
  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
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

  const to = process.env.CONTACT_TO || "aymen@ziouche.dev";
  const key = process.env.RESEND_API_KEY;
  if (!key) return viaFormSubmit(to, { name, email, subject, fields });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[contact] resend failed", res.status, await res.text());
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

/**
 * No-account delivery through FormSubmit (https://formsubmit.co). The very first message
 * sent to an address triggers an "activate this form" email; after one click, messages
 * arrive as normal emails with Reply-To set to the visitor.
 */
async function viaFormSubmit(
  to: string,
  m: { name: string; email: string; subject: string; fields: [string, string][] },
) {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      // FormSubmit ties a form to the site it's posted from
      Origin: "https://ziouche.dev",
      Referer: "https://ziouche.dev/",
    },
    body: JSON.stringify({
      name: m.name,
      email: m.email,
      ...Object.fromEntries(m.fields),
      _replyto: m.email,
      _subject: m.subject,
      _template: "table",
      _captcha: "false",
    }),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
  const ok = res.ok && String(data.success) === "true";
  if (ok) return NextResponse.json({ ok: true });

  console.error("[contact] formsubmit failed", res.status, JSON.stringify(data));
  // not activated yet: let the visitor's email app take the message instead
  if (/activat/i.test(data.message ?? "")) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  return NextResponse.json({ error: "send_failed" }, { status: 502 });
}
