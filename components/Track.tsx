"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { flush, track, trackOnce } from "@/lib/track";

/** Counts visits, reading time, scroll depth, sections seen, clicks out, forms, speed and errors. */
export default function Track() {
  const path = usePathname();
  const off = path === "/stats" || path === "/p";
  useReportWebVitals((m) => {
    if (!off && ["LCP", "INP", "CLS"].includes(m.name)) track(m.name.toLowerCase(), m.name === "CLS" ? +m.value.toFixed(3) : Math.round(m.value));
  });
  useEffect(() => {
    if (off) return;
    track("view", undefined, path);
    let seconds = 0;
    let deep = 0;
    let sent = false;
    const t = setInterval(() => document.visibilityState === "visible" && seconds < 1800 && seconds++, 1000);
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      deep = Math.max(deep, max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 100);
    };
    scroll();
    const leave = () => {
      if (!sent && seconds > 0) {
        sent = true;
        track("time", seconds, path);
        track("depth", deep, path);
      }
      flush();
    };
    const hide = () => document.visibilityState === "hidden" && leave();
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const h = a.getAttribute("href") ?? "";
      const name = h.startsWith("mailto:") ? "email" : h.includes("wa.me") ? "whatsapp" : h.endsWith(".pdf") ? "cv" : /^https?:/.test(h) && a.hostname !== location.hostname ? a.hostname : h.startsWith("#") ? h : "";
      if (name) track("click", name, path);
    };
    const submit = (e: Event) => track("form-submit", (e.target as HTMLElement).className.split(" ")[0] || "form", path);
    const bad = (e: ErrorEvent) => trackOnce("js-error", String(e.message).slice(0, 100));
    const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && trackOnce("seen", x.target.id || x.target.className.toString().split(" ")[0])), { threshold: 0.3 });
    document.querySelectorAll("main section").forEach((s) => io.observe(s));
    addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", hide);
    addEventListener("pagehide", leave);
    document.addEventListener("click", click, true);
    document.addEventListener("submit", submit, true);
    addEventListener("error", bad);
    return () => {
      leave();
      clearInterval(t);
      io.disconnect();
      removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", hide);
      removeEventListener("pagehide", leave);
      document.removeEventListener("click", click, true);
      document.removeEventListener("submit", submit, true);
      removeEventListener("error", bad);
    };
  }, [path, off]);
  return null;
}
