"use client";
// Cookie-free statistics. Nothing is saved on the visitor's device. See relay/src/stats.ts.

const url = () =>
  process.env.NEXT_PUBLIC_RELAY ? process.env.NEXT_PUBLIC_RELAY.replace(/^ws/, "http") + "/e" : process.env.NODE_ENV === "development" ? `http://${location.hostname}:8790/e` : null;

type Ev = { n: string; v?: string | number; p: string };
let queue: Ev[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;
const once = new Set<string>();

export const mine = () => {
  try {
    return localStorage.getItem("az-owner") === "1"; // set by opening /stats, so you don't count yourself
  } catch {
    return false;
  }
};

export function flush() {
  clearTimeout(timer);
  timer = undefined;
  const to = url();
  if (!queue.length || !to) return;
  const q = new URLSearchParams(location.search);
  let ref = "";
  try {
    const h = document.referrer && new URL(document.referrer).hostname.replace(/^www\./, "");
    if (h && h !== location.hostname) ref = h;
  } catch {}
  const body = JSON.stringify({ e: queue.splice(0, 30), r: ref, u: q.get("utm_source") || q.get("ref") || "" });
  if (!navigator.sendBeacon?.(to, body)) fetch(to, { method: "POST", body, keepalive: true }).catch(() => {});
}

export function track(n: string, v?: string | number, p = location.pathname) {
  if (typeof window === "undefined" || mine()) return;
  queue.push({ n, v, p });
  timer ??= setTimeout(flush, 2500);
}
export function trackOnce(n: string, v?: string | number) {
  const k = `${location.pathname}|${n}|${v ?? ""}`;
  if (once.has(k)) return;
  once.add(k);
  track(n, v);
}
