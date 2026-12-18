"use client";
import { useCallback, useEffect, useState } from "react";
import { Mark } from "./two/bits";
import "./two/two.css";
import "./stats.css";

type Row = { k: string; n: number; views?: number; times?: number };
type Report = Record<"days" | "pages" | "refs" | "sources" | "countries" | "devices" | "browsers" | "events" | "seen" | "clicks" | "time" | "depth" | "vitals", Row[]> & {
  last: { ts: number; path: string; name: string; val: string | null; country: string; device: string; ref: string }[];
};
const api = () => (process.env.NEXT_PUBLIC_RELAY ? process.env.NEXT_PUBLIC_RELAY.replace(/^ws/, "http") : `http://${location.hostname}:8790`);
const names: Record<string, string> = {
  "headline-pressed": "Pressed the headline", "demo-used": "Used a demo", "phone-code-opened": "Opened the phone code", "phone-connected": "Connected a phone",
  "contact-started": "Started the contact form", "contact-sent": "Sent the contact form", "contact-failed": "Contact form failed", "form-submit": "Submitted a form", "js-error": "Hit an error",
};
const country = (c: string) => {
  try {
    return new Intl.DisplayNames("en", { type: "region" }).of(c) ?? c;
  } catch {
    return c;
  }
};

/** Private. Opened with the key after the #, which then stays in this browser only. */
export default function StatsPage() {
  const [key, setKey] = useState("");
  const [days, setDays] = useState(30);
  const [r, setR] = useState<Report | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    const h = location.hash.slice(1);
    if (h) {
      localStorage.setItem("az-stats", h);
      history.replaceState(null, "", "/stats");
    }
    const k = localStorage.getItem("az-stats") ?? "";
    if (k) localStorage.setItem("az-owner", "1");
    else setErr("Open this page with your private link.");
    setKey(k);
  }, []);
  const load = useCallback(() => {
    if (!key) return;
    fetch(`${api()}/stats?days=${days}`, { headers: { authorization: `Bearer ${key}` } })
      .then((x) => (x.ok ? x.json() : Promise.reject(x.status)))
      .then((x) => {
        setR(x);
        setErr("");
      })
      .catch((e) => setErr(e === 401 ? "That link isn't valid any more." : "The stats service didn't answer. Try again."));
  }, [key, days]);
  useEffect(() => {
    // Each report reads every stored event, so refresh only while the tab is in view, and rarely.
    let last = 0;
    const tick = () => {
      if (document.visibilityState !== "visible" || Date.now() - last < 5 * 60_000) return;
      last = Date.now();
      load();
    };
    tick();
    const t = setInterval(tick, 30_000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [load]);

  const people = r?.days.reduce((t, d) => t + d.n, 0) ?? 0;
  const max = Math.max(1, ...(r?.days.map((d) => d.n) ?? []));
  const v = (k: string) => r?.vitals.find((x) => x.k === k)?.n;
  return (
    <main className="two st">
      <header>
        <h1>
          <Mark /> Who came by
        </h1>
        <div role="group" aria-label="Period">
          {[1, 7, 30, 90, 365].map((d) => (
            <button key={d} aria-pressed={d === days} onClick={() => setDays(d)}>
              {d === 1 ? "Today" : d === 365 ? "Year" : `${d} days`}
            </button>
          ))}
        </div>
      </header>
      {err && <p className="st-err">{err}</p>}
      {r && (
        <>
          <section className="st-big">
            <p>
              <b>{people}</b> visits from <b>{r.pages.reduce((t, p) => t + (p.views ?? 0), 0)}</b> page views. <b>{r.events.find((e) => e.k === "contact-sent")?.n ?? 0}</b> sent the contact form.
            </p>
            <div className="st-days" role="img" aria-label="Visits per day">
              {r.days.map((d) => (
                <i key={d.k} title={`${d.k}: ${d.n}`} style={{ height: `${Math.max(4, (d.n / max) * 100)}%` }} />
              ))}
            </div>
            <p className="st-note">One person on two different days counts as two visits. Your own visits from this browser aren&apos;t counted.</p>
          </section>
          <div className="st-grid">
            <T t="Came from" rows={r.refs} empty="Nobody followed a link yet" />
            <T t="Campaign links" rows={r.sources} empty="Add ?ref=reddit to links you share" />
            <T t="Pages" rows={r.pages} />
            <T t="Countries" rows={r.countries} f={country} />
            <T t="What they did" rows={r.events} f={(k) => names[k] ?? k} />
            <T t="Sections they saw" rows={r.seen} />
            <T t="Links they clicked" rows={r.clicks} />
            <T t="Devices" rows={r.devices} />
            <T t="Browsers" rows={r.browsers} />
            <T t="Seconds on page" rows={r.time} />
            <T t="How far they scrolled, %" rows={r.depth} />
            <section>
              <h2>Speed</h2>
              <ul>
                <li><span>Main content shows</span><b>{v("lcp") ? `${(v("lcp")! / 1000).toFixed(1)} s` : "no data"}</b></li>
                <li><span>Answers a tap in</span><b>{v("inp") ? `${Math.round(v("inp")!)} ms` : "no data"}</b></li>
                <li><span>Layout jumps</span><b>{v("cls") !== undefined ? v("cls")!.toFixed(2) : "no data"}</b></li>
              </ul>
            </section>
          </div>
          <section className="st-last">
            <h2>Latest</h2>
            <ul>
              {r.last.map((e, i) => (
                <li key={i}>
                  <time>{new Date(e.ts).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</time>
                  <span>
                    {e.name === "view" ? "Opened" : e.name === "click" ? "Clicked" : names[e.name] ?? e.name} {e.val} on {e.path}
                  </span>
                  <span>
                    {country(e.country)}, {e.device}
                    {e.ref && `, from ${e.ref}`}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}

function T({ t, rows, f = (k) => k, empty = "Nothing yet" }: { t: string; rows: Row[]; f?: (k: string) => string; empty?: string }) {
  const max = Math.max(1, ...rows.map((x) => x.n));
  return (
    <section>
      <h2>{t}</h2>
      {rows.length ? (
        <ul>
          {rows.map((x) => (
            <li key={x.k}>
              <span>{f(x.k)}</span>
              <b>{x.n}</b>
              <i style={{ width: `${(x.n / max) * 100}%` }} />
            </li>
          ))}
        </ul>
      ) : (
        <p>{empty}</p>
      )}
    </section>
  );
}
