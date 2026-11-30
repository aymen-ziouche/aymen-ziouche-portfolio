"use client";

import { useEffect, useRef, useState } from "react";
import { scenes } from "../os/scene";
import { pageHour } from "./hour";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

/** Hours of the page's day when dusk and night take over. */
const DUSK = [15.8, 18] as const;
const NIGHT = [18.6, 20.2] as const;

/**
 * One painted Annaba scene fixed behind the whole page. Scrolling moves it through a
 * day: golden hour, dusk, night. Layers share one cover-sized box so they line up.
 */
export default function Sky() {
  const box = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLCanvasElement>(null);
  const [tall, setTall] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 9/10)");
    const on = () => setTall(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = box.current!;
    const cv = fx.current!;
    const ctx = cv.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = scenes[tall ? "day-tall" : "day-wide"];
    let p = 0;
    let hour = 7;
    let w = 0;
    let h = 0;
    let raf = 0;

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.width = Math.round(r.width * dpr);
      h = cv.height = Math.round(r.height * dpr);
    };

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const glints = Array.from({ length: tall ? 70 : 120 }, () => {
      const mid = (scene.glint[0] + scene.glint[1]) / 2;
      const half = ((scene.glint[1] - scene.glint[0]) / 2) * (Math.random() < 0.7 ? 0.55 : 1);
      return { x: rnd(mid - half, mid + half), y: rnd(scene.sea + 0.01, scene.sea + (1 - scene.sea) * 0.7), l: rnd(4, 13), ph: rnd(0, 6.3), sp: rnd(0.6, 1.8) };
    });
    const stars = Array.from({ length: 110 }, () => ({ x: rnd(0, 1), y: rnd(0, tall ? 0.5 : 0.48), r: rnd(0.6, 1.5), ph: rnd(0, 6.3), sp: rnd(0.4, 1.3) }));

    const read = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      p = clamp(window.scrollY / (max || 1));
      hour = pageHour();
      const dusk = ramp(hour, DUSK[0], DUSK[1]);
      const night = ramp(hour, NIGHT[0], NIGHT[1]);
      el.style.setProperty("--dusk", dusk.toFixed(3));
      el.style.setProperty("--night", night.toFixed(3));
      el.style.setProperty("--hero", (1 - ramp(window.scrollY / window.innerHeight, 0.08, 0.55)).toFixed(3));
      el.style.setProperty("--zoom", (1.02 + p * 0.07).toFixed(4));
      document.documentElement.style.setProperty("--p", p.toFixed(4));
      if (still) draw(0);
    };

    const draw = (t: number) => {
      const s = t / 1000;
      const k = w / 1400;
      const dusk = ramp(hour, DUSK[0], DUSK[1]);
      const night = ramp(hour, NIGHT[0], NIGHT[1]);
      ctx.clearRect(0, 0, w, h);
      // sun glints by day, pink at dusk, silver under the moon
      for (const g of glints) {
        const a = Math.max(0, Math.sin(s * g.sp + g.ph)) ** 3 * (1 - dusk * 0.55 + night * 0.4);
        if (a < 0.03) continue;
        const c = night > 0.5 ? "232,238,255" : dusk > 0.5 ? "255,190,200" : "255,242,196";
        ctx.strokeStyle = `rgba(${c},${a * 0.85})`;
        ctx.lineWidth = 2 * k;
        ctx.beginPath();
        ctx.moveTo(g.x * w - g.l * k, g.y * h);
        ctx.lineTo(g.x * w + g.l * k, g.y * h);
        ctx.stroke();
      }
      const starA = Math.max(dusk * 0.35, night);
      if (starA > 0.02) {
        for (const st of stars) {
          const a = starA * (0.25 + 0.75 * Math.max(0, Math.sin(s * st.sp + st.ph)) ** 2);
          ctx.fillStyle = `rgba(255,255,255,${a})`;
          ctx.beginPath();
          ctx.arc(st.x * w, st.y * h, st.r * k * 1.4, 0, 6.3);
          ctx.fill();
        }
      }
      if (!still) raf = requestAnimationFrame(draw);
    };

    size();
    read();
    if (!still) raf = requestAnimationFrame(draw);
    const onScroll = () => read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      size();
      read();
    });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [tall]);

  const shape = tall ? "tall" : "wide";
  const d = scenes[`day-${shape}`].depth;

  return (
    <div className="sky" aria-hidden="true">
      <div ref={box} className="sky-box" style={{ ["--ar" as string]: scenes[`day-${shape}`].ar }}>
        {(["day", "dusk", "night"] as const).map((t) => (
          <picture key={t} className={`sky-paint sky-${t}`}>
            <source media="(max-aspect-ratio: 9/10)" srcSet={`/os/wall-${t}-tall.webp`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/os/wall-${t}-wide.webp`} alt="" fetchPriority={t === "day" ? "high" : "low"} />
          </picture>
        ))}
        <canvas ref={fx} className="sky-fx" />
        <div className="gulls">
          {[0, 1, 2].map((i) => (
            <svg key={i} className="gull" style={{ ["--i" as string]: i }} viewBox="0 0 40 14">
              <path d="M1 8 Q10 0 20 8 Q30 0 39 8" />
            </svg>
          ))}
        </div>
        <div className={`sky-name ${shape}`}>
          <p className="sky-tag">Mobile and full-stack engineer, Annaba</p>
          <p className="sky-title">
            Aymen
            <br />
            Ziouche
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="sky-depth"
          src={`/os/depth-day-${shape}.webp`}
          alt=""
          style={{ left: `${d.left}%`, top: `${d.top}%`, width: `${d.width}%` }}
        />
      </div>
    </div>
  );
}
