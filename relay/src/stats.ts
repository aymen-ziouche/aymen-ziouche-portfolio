// First-party, cookie-free visit statistics for ziouche.dev.
// A visitor is a hash of (secret salt of the day + IP + browser). The salt is thrown away every
// night, so nobody can be followed from one day to the next, and the IP itself is never stored.
import { DurableObject } from "cloudflare:workers";
import type { Env } from "./index";

type Ev = { n: string; v?: string | number; p: string };
type Meta = { ref: string; src: string; country: string; device: string; browser: string; ip: string; ua: string };
const KEEP_DAYS = 400;
const day = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);

export class Stats extends DurableObject<Env> {
  private rate = new Map<string, { at: number; n: number }>();
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS ev(ts INTEGER, day TEXT, vid TEXT, path TEXT, name TEXT, val TEXT, ref TEXT, src TEXT, country TEXT, device TEXT, browser TEXT);
      CREATE INDEX IF NOT EXISTS ev_day ON ev(day, name);
      CREATE TABLE IF NOT EXISTS salt(day TEXT PRIMARY KEY, s TEXT);`);
  }

  private salt(d: string) {
    const sql = this.ctx.storage.sql;
    const row = sql.exec<{ s: string }>("SELECT s FROM salt WHERE day=?", d).toArray()[0];
    if (row) return row.s;
    const s = crypto.randomUUID();
    sql.exec("DELETE FROM salt");
    sql.exec("INSERT INTO salt VALUES(?,?)", d, s);
    sql.exec("DELETE FROM ev WHERE day<?", day(Date.now() - KEEP_DAYS * 864e5));
    return s;
  }

  async add(evs: Ev[], m: Meta) {
    const d = day();
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${this.salt(d)}|${m.ip}|${m.ua}`));
    const vid = Array.from(new Uint8Array(buf).slice(0, 8), (b) => b.toString(16).padStart(2, "0")).join("");
    const now = Date.now();
    const r = this.rate.get(vid);
    const cur = r && now - r.at < 60_000 ? { at: r.at, n: r.n + evs.length } : { at: now, n: evs.length };
    if (this.rate.size > 5000) this.rate.clear();
    this.rate.set(vid, cur);
    if (cur.n > 240) return;
    for (const e of evs)
      this.ctx.storage.sql.exec("INSERT INTO ev VALUES(?,?,?,?,?,?,?,?,?,?,?)", now, d, vid, e.p, e.n, e.v === undefined ? null : String(e.v), m.ref, m.src, m.country, m.device, m.browser);
  }

  // Reports scan the event table, so one is reused for a minute whoever asks.
  private cache = new Map<number, { at: number; r: ReturnType<Stats["build"]> }>();
  async report(days: number) {
    const hit = this.cache.get(days);
    if (hit && Date.now() - hit.at < 60_000) return hit.r;
    const r = this.build(days);
    this.cache.set(days, { at: Date.now(), r });
    return r;
  }

  private build(days: number) {
    const from = day(Date.now() - (days - 1) * 864e5);
    const q = (s: string, ...a: string[]) => this.ctx.storage.sql.exec(s, from, ...a).toArray();
    const top = (col: string, name = "view") => q(`SELECT ${col} k, COUNT(DISTINCT day||vid) n FROM ev WHERE day>=? AND name='${name}' AND ${col}<>'' GROUP BY k ORDER BY n DESC LIMIT 25`);
    return {
      from,
      days: q("SELECT day k, COUNT(DISTINCT vid) n, COUNT(*) views FROM ev WHERE day>=? AND name='view' GROUP BY day ORDER BY day"),
      pages: q("SELECT path k, COUNT(DISTINCT day||vid) n, COUNT(*) views FROM ev WHERE day>=? AND name='view' GROUP BY path ORDER BY n DESC LIMIT 40"),
      refs: top("ref"),
      sources: top("src"),
      countries: top("country"),
      devices: top("device"),
      browsers: top("browser"),
      events: q("SELECT name k, COUNT(DISTINCT day||vid) n, COUNT(*) times FROM ev WHERE day>=? AND name NOT IN ('view','time','depth','lcp','inp','cls','seen','click') GROUP BY name ORDER BY n DESC LIMIT 60"),
      seen: top("val", "seen"),
      clicks: top("val", "click"),
      time: q("SELECT path k, CAST(AVG(CAST(val AS REAL)) AS INTEGER) n, COUNT(*) times FROM ev WHERE day>=? AND name='time' GROUP BY path ORDER BY times DESC LIMIT 20"),
      depth: q("SELECT path k, CAST(AVG(CAST(val AS REAL)) AS INTEGER) n, COUNT(*) times FROM ev WHERE day>=? AND name='depth' GROUP BY path ORDER BY times DESC LIMIT 20"),
      vitals: q("SELECT name k, AVG(CAST(val AS REAL)) n, COUNT(*) times FROM ev WHERE day>=? AND name IN ('lcp','inp','cls') GROUP BY name"),
      last: q("SELECT ts, path, name, val, country, device, ref FROM ev WHERE day>=? AND name NOT IN ('time','depth','lcp','inp','cls','seen') ORDER BY ts DESC LIMIT 40"),
    };
  }
}

const bot = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|facebookexternalhit|whatsapp|embed/i;
const word = (v: unknown, n: number) => (typeof v === "string" ? v.replace(/[\p{C}]/gu, "").slice(0, n) : "");

export async function collect(req: Request, env: Env): Promise<Response> {
  const ua = req.headers.get("user-agent") ?? "";
  if (!ua || bot.test(ua)) return new Response(null, { status: 204 });
  const raw = await req.text();
  if (raw.length > 6000) return new Response(null, { status: 413 });
  let b: { e?: unknown; r?: unknown; u?: unknown };
  try {
    b = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!b || !Array.isArray(b.e)) return new Response(null, { status: 400 });
  const evs: Ev[] = [];
  for (const x of b.e.slice(0, 30) as Record<string, unknown>[]) {
    const n = word(x?.n, 40);
    const p = word(x?.p, 120).split(/[?#]/)[0];
    if (!/^[a-z0-9:_-]+$/.test(n) || !p.startsWith("/")) continue;
    evs.push({ n, p, v: typeof x.v === "number" && Number.isFinite(x.v) ? x.v : word(x.v, 120) || undefined });
  }
  if (!evs.length) return new Response(null, { status: 204 });
  await env.STATS.get(env.STATS.idFromName("main")).add(evs, {
    ref: word(b.r, 80),
    src: word(b.u, 60),
    country: word((req as Request & { cf?: { country?: string } }).cf?.country, 2),
    device: /ipad|tablet/i.test(ua) ? "tablet" : /mobi|android|iphone/i.test(ua) ? "phone" : "computer",
    browser: /edg\//i.test(ua) ? "Edge" : /opr\//i.test(ua) ? "Opera" : /instagram/i.test(ua) ? "Instagram" : /fban|fbav/i.test(ua) ? "Facebook" : /linkedin/i.test(ua) ? "LinkedIn" : /firefox|fxios/i.test(ua) ? "Firefox" : /chrome|crios/i.test(ua) ? "Chrome" : /safari/i.test(ua) ? "Safari" : "Other",
    ip: req.headers.get("cf-connecting-ip") ?? "",
    ua,
  });
  return new Response(null, { status: 204 });
}

export async function readStats(req: Request, env: Env): Promise<Response> {
  const enc = new TextEncoder();
  const a = await crypto.subtle.digest("SHA-256", enc.encode((req.headers.get("authorization") ?? "").replace(/^Bearer /, "")));
  const b = await crypto.subtle.digest("SHA-256", enc.encode(env.STATS_KEY || crypto.randomUUID()));
  if (!crypto.subtle.timingSafeEqual(a, b)) return new Response("no", { status: 401 });
  const days = Math.min(400, Math.max(1, Number(new URL(req.url).searchParams.get("days")) || 30));
  return Response.json(await env.STATS.get(env.STATS.idFromName("main")).report(days), { headers: { "cache-control": "no-store" } });
}
