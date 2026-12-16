"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export type CableHandle = { pulse: () => void };
export const PULSE_MS = 520;
const N = 20;

/**
 * A real hanging cable between the two elements marked data-plug="a" and data-plug="b" in the
 * same stage. Verlet rope: it sags, swings with scrolling and can be pushed with the pointer.
 * pulse() sends a bulge down the line, which is how a tap on one side reaches the other.
 */
const Cable = forwardRef<CableHandle, { slack?: number }>(function Cable({ slack = 1.18 }, ref) {
  const svg = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const bulge = useRef<SVGPathElement>(null);
  const ends = useRef<(SVGCircleElement | null)[]>([]);
  const start = useRef<() => void>(() => {});
  const pulses = useRef<number[]>([]);

  useImperativeHandle(ref, () => ({
    pulse: () => {
      pulses.current.push(performance.now());
      start.current();
    },
  }));

  useEffect(() => {
    const el = svg.current!;
    const stage = el.parentElement!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const P = Array.from({ length: N }, () => ({ x: 0, y: 0, px: 0, py: 0 }));
    const mouse = { x: -999, y: -999 };
    let raf = 0;
    let seen = false;
    let ready = false;
    let quiet = 0;

    const anchors = () => {
      const s = stage.getBoundingClientRect();
      const at = (k: string) => {
        const n = stage.querySelector<HTMLElement>(`[data-plug="${k}"]`)!;
        const r = n.getBoundingClientRect();
        const [fx, fy] = (getComputedStyle(n).getPropertyValue("--plug").trim() || "1 .5").split(" ").map(Number);
        return { x: r.left - s.left + r.width * fx, y: r.top - s.top + r.height * fy };
      };
      return [at("a"), at("b")] as const;
    };

    const step = () => {
      const [a, b] = anchors();
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const rest = (dist * slack) / (N - 1);
      if (!ready) {
        P.forEach((p, i) => {
          const t = i / (N - 1);
          p.x = p.px = a.x + (b.x - a.x) * t;
          p.y = p.py = a.y + (b.y - a.y) * t + Math.sin(Math.PI * t) * dist * 0.22;
        });
      }
      let moved = 0;
      for (let k = ready ? 1 : 90; k > 0; k--) {
        for (const p of P) {
          const vx = (p.x - p.px) * 0.965;
          const vy = (p.y - p.py) * 0.965;
          p.px = p.x;
          p.py = p.y;
          p.x += vx;
          p.y += vy + 0.42;
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < 46 && d > 0.1) {
            p.x += (dx / d) * (46 - d) * 0.35;
            p.y += (dy / d) * (46 - d) * 0.35;
          }
        }
        for (let c = 0; c < 14; c++) {
          P[0].x = a.x;
          P[0].y = a.y;
          P[N - 1].x = b.x;
          P[N - 1].y = b.y;
          for (let i = 1; i < N; i++) {
            const p = P[i - 1];
            const q = P[i];
            const dx = q.x - p.x;
            const dy = q.y - p.y;
            const d = Math.hypot(dx, dy) || 1;
            const f = ((d - rest) / d) * 0.5;
            p.x += dx * f;
            p.y += dy * f;
            q.x -= dx * f;
            q.y -= dy * f;
          }
        }
        P[0].x = a.x;
        P[0].y = a.y;
        P[N - 1].x = b.x;
        P[N - 1].y = b.y;
      }
      ready = true;
      for (const p of P) moved = Math.max(moved, Math.abs(p.x - p.px) + Math.abs(p.y - p.py));
      return moved;
    };

    const draw = (now: number) => {
      let d = `M${P[0].x.toFixed(1)} ${P[0].y.toFixed(1)}`;
      for (let i = 1; i < N - 1; i++) d += `Q${P[i].x.toFixed(1)} ${P[i].y.toFixed(1)} ${((P[i].x + P[i + 1].x) / 2).toFixed(1)} ${((P[i].y + P[i + 1].y) / 2).toFixed(1)}`;
      d += `L${P[N - 1].x.toFixed(1)} ${P[N - 1].y.toFixed(1)}`;
      line.current!.setAttribute("d", d);
      [P[0], P[N - 1]].forEach((p, i) => {
        ends.current[i]!.setAttribute("cx", String(p.x));
        ends.current[i]!.setAttribute("cy", String(p.y));
      });
      pulses.current = pulses.current.filter((t) => now - t < PULSE_MS);
      const t = pulses.current[pulses.current.length - 1];
      const b = bulge.current!;
      if (t === undefined || still) b.style.opacity = "0";
      else {
        const len = line.current!.getTotalLength();
        const k = (now - t) / PULSE_MS;
        b.setAttribute("d", d);
        b.style.opacity = "1";
        b.style.strokeDasharray = `26 ${len + 60}`;
        b.style.strokeDashoffset = String(-k * (len - 26));
      }
    };

    const loop = (now: number) => {
      const moved = step();
      draw(now);
      quiet = moved < 0.06 && !pulses.current.length ? quiet + 1 : 0;
      raf = seen && quiet < 40 && !still ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      quiet = 0;
      if (seen && !raf) raf = requestAnimationFrame(loop);
    };
    start.current = wake;

    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) wake();
    });
    io.observe(stage);
    const ro = new ResizeObserver(wake);
    ro.observe(stage);
    const move = (e: PointerEvent) => {
      if (!seen || e.pointerType === "touch") return;
      const r = stage.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      wake();
    };
    let last = scrollY;
    const scroll = () => {
      const dy = scrollY - last;
      last = scrollY;
      if (!seen || still) return;
      // the page moves, the slack lags behind
      for (let i = 1; i < N - 1; i++) P[i].py -= Math.max(-9, Math.min(9, dy * 0.12)) * Math.sin((Math.PI * i) / (N - 1));
      wake();
    };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { passive: true });
    document.fonts?.ready.then(wake);
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      seen = false;
      io.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
    };
  }, [slack]);

  return (
    <svg ref={svg} className="cable" aria-hidden="true">
      <path ref={line} className="cable-line" />
      <path ref={bulge} className="cable-bulge" />
      {[0, 1].map((i) => (
        <circle key={i} ref={(n) => { ends.current[i] = n; }} r="10" className="cable-end" />
      ))}
    </svg>
  );
});
export default Cable;
