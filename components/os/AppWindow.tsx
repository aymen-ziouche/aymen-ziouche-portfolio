"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { App } from "@/lib/content";

type Props = {
  app: App;
  from: DOMRect | null;
  closing: boolean;
  onClosed: () => void;
  onClose: () => void;
  children: React.ReactNode;
};

const EASE_OPEN = "cubic-bezier(.2,.9,.22,1)";
const EASE_CLOSE = "cubic-bezier(.4,0,.2,1)";

/** Grows out of the tapped icon like an iOS app launch, and shrinks back into it on close. */
export default function AppWindow({ app, from, closing, onClosed, onClose, children }: Props) {
  const win = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const startY = useRef<number | null>(null);
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const frames = (r: DOMRect) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    return [
      {
        transform: `translate(${r.left}px, ${r.top}px) scale(${r.width / vw}, ${r.height / vh})`,
        borderRadius: `${(22 * vw) / r.width}px / ${(22 * vh) / r.height}px`,
      },
      { transform: "translate(0px, 0px) scale(1, 1)", borderRadius: "0px" },
    ];
  };

  useLayoutEffect(() => {
    const el = win.current!;
    back.current?.focus({ preventScroll: true });
    if (!from || still) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
      return;
    }
    el.animate(frames(from), { duration: 520, easing: EASE_OPEN });
    el.querySelector(".app-cover")?.animate([{ opacity: 1 }, { opacity: 1, offset: 0.12 }, { opacity: 0, offset: 0.42 }, { opacity: 0 }], {
      duration: 520,
      easing: "linear",
      fill: "forwards",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!closing) return;
    const el = win.current!;
    const target = document.querySelector<HTMLElement>(`[data-icon="${app.id}"] img`)?.getBoundingClientRect() ?? from;
    if (!target || still) {
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160 }).onfinish = onClosed;
      return;
    }
    const cover = el.querySelector<HTMLElement>(".app-cover");
    cover?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, fill: "forwards" });
    el.animate(frames(target).reverse(), { duration: 420, easing: EASE_CLOSE, fill: "forwards" }).onfinish = onClosed;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closing]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose]);

  return (
    <div
      ref={win}
      className={`app app-${app.kind} app-id-${app.id}`}
      role="dialog"
      aria-modal="true"
      aria-label={app.name}
      style={{ ["--tint" as string]: app.tint }}
      onTouchStart={(e) => {
        const sc = win.current!.querySelector(".app-scroll");
        startY.current = sc && sc.scrollTop <= 0 ? e.touches[0].clientY : null;
      }}
      onTouchEnd={(e) => {
        if (startY.current !== null && e.changedTouches[0].clientY - startY.current > 140) onClose();
        startY.current = null;
      }}
    >
      <div className="app-cover" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={app.icon} alt="" />
      </div>
      <div className="app-bar">
        <button ref={back} className="app-back" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          Home
        </button>
      </div>
      <div className="app-scroll">{children}</div>
      <button className="app-home" onClick={onClose} aria-label="Close and go to the home screen">
        <span />
      </button>
    </div>
  );
}
