"use client";

import { useEffect, useRef, useState } from "react";
import { scenes } from "./scene";

type Props = {
  night: boolean;
  dim: boolean; // home screen: slightly dimmer so widgets read well
  clock?: React.ReactNode; // drawn between the painting and the basilica (depth effect)
};

/**
 * The painted Annaba wallpaper. One "box" is sized like object-fit: cover, so every
 * layer inside it (painting, sparkles, clock, basilica cutout) shares coordinates.
 */
export default function Wallpaper({ night, dim, clock }: Props) {
  const [tall, setTall] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 9/10)");
    const on = () => setTall(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // pointer parallax: the whole painting drifts a little, like a phone's perspective zoom
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = box.current!;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--px", `${(-x * 14).toFixed(1)}px`);
        el.style.setProperty("--py", `${(-y * 10).toFixed(1)}px`);
      });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // living details: glints on the sea, twinkling stars at night
  useEffect(() => {
    const cv = fx.current!;
    const ctx = cv.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = scenes[`${night ? "night" : "day"}-${tall ? "tall" : "wide"}`];
    let raf = 0;
    let w = 0;
    let h = 0;

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.width = Math.round(r.width * dpr);
      h = cv.height = Math.round(r.height * dpr);
    };
    size();

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    // glints cluster under the sun/moon and thin out away from it
    const glints = Array.from({ length: tall ? 70 : 120 }, () => {
      const spread = Math.random() < 0.7 ? 0.5 : 1;
      const mid = (scene.glint[0] + scene.glint[1]) / 2;
      const half = ((scene.glint[1] - scene.glint[0]) / 2) * spread;
      return {
        x: rnd(mid - half, mid + half),
        y: rnd(scene.sea + 0.01, Math.min(1, scene.sea + (1 - scene.sea) * 0.75)),
        len: rnd(4, 14),
        ph: rnd(0, Math.PI * 2),
        sp: rnd(0.6, 1.8),
      };
    });
    const stars = night
      ? Array.from({ length: 90 }, () => ({ x: rnd(0, 1), y: rnd(0, scene.light.y * 0.95), r: rnd(0.6, 1.6), ph: rnd(0, 6.28), sp: rnd(0.4, 1.3) }))
      : [];

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const s = t / 1000;
      const k = w / 1400; // scale strokes with the box
      for (const g of glints) {
        const a = Math.max(0, Math.sin(s * g.sp + g.ph)) ** 3;
        if (a < 0.02) continue;
        ctx.strokeStyle = night ? `rgba(235,240,255,${a * 0.85})` : `rgba(255,244,200,${a * 0.9})`;
        ctx.lineWidth = 2 * k;
        ctx.beginPath();
        ctx.moveTo(g.x * w - g.len * k, g.y * h);
        ctx.lineTo(g.x * w + g.len * k, g.y * h);
        ctx.stroke();
      }
      for (const st of stars) {
        const a = 0.25 + 0.75 * Math.max(0, Math.sin(s * st.sp + st.ph)) ** 2;
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(st.x * w, st.y * h, st.r * k * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [night, tall]);

  const shape = tall ? "tall" : "wide";
  const scene = scenes[`${night ? "night" : "day"}-${shape}`];

  return (
    <div className={`wp${dim ? " dim" : ""}`} aria-hidden="true">
      <div ref={box} className="wp-box" style={{ ["--ar" as string]: scene.ar }}>
        {(["day", "night"] as const).map((t) => (
          <picture key={t} className={`wp-paint${(t === "night") === night ? " on" : ""}`}>
            <source media="(max-aspect-ratio: 9/10)" srcSet={`/os/wall-${t}-tall.webp`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/os/wall-${t}-wide.webp`} alt="" fetchPriority={t === "day" ? "high" : "low"} />
          </picture>
        ))}
        <canvas ref={fx} className="wp-fx" />
        {!night && (
          <div className="gulls">
            {[0, 1, 2].map((i) => (
              <svg key={i} className="gull" style={{ ["--i" as string]: i }} viewBox="0 0 40 14">
                <path d="M1 8 Q10 0 20 8 Q30 0 39 8" />
              </svg>
            ))}
          </div>
        )}
        <div className={`wp-clock ${shape}`}>{clock}</div>
        {(["day", "night"] as const).map((t) => {
          const d = scenes[`${t}-${shape}`].depth;
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={t + shape}
              className={`wp-depth${(t === "night") === night ? " on" : ""}`}
              src={`/os/depth-${t}-${shape}.webp`}
              alt=""
              style={{ left: `${d.left}%`, top: `${d.top}%`, width: `${d.width}%` }}
            />
          );
        })}
      </div>
    </div>
  );
}
