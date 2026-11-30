"use client";

import { useEffect, useRef } from "react";

type Props = {
  leaving: boolean;
  onUnlock: () => void;
  onToggleNight: () => void;
};

const notes = [
  { app: "Messages", icon: "/os/icons/messages.webp", title: "Aymen", body: "Hi! I build apps people open every day. Have a look around.", when: "now" },
  { app: "Wajed", icon: "/os/icons/wajed.webp", title: "Repair #1077 is ready", body: "Rania's iPhone 11 can be collected.", when: "2m ago" },
  { app: "Riwaya Coffee", icon: "/os/icons/riwaya.webp", title: "Table booked", body: "4 people, Thursday at 19:00.", when: "9m ago" },
];

/** The clock itself lives in the wallpaper (behind the basilica); this is everything on top. */
export default function Lock({ leaving, onUnlock, onToggleNight }: Props) {
  const startY = useRef<number | null>(null);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (["Enter", " ", "ArrowUp", "Escape"].includes(e.key)) onUnlock();
    };
    const wheel = (e: WheelEvent) => {
      if (e.deltaY > 8) onUnlock();
    };
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, [onUnlock]);

  return (
    <section
      className={`lock${leaving ? " leaving" : ""}`}
      aria-label="Lock screen"
      onPointerDown={(e) => (startY.current = e.clientY)}
      onPointerUp={(e) => {
        const dy = startY.current === null ? 0 : startY.current - e.clientY;
        startY.current = null;
        // a swipe up or a plain tap both open the home screen
        if (dy > 40 || Math.abs(dy) < 8) onUnlock();
      }}
    >
      <ol className="lock-notes" aria-label="Notifications">
        {notes.map((n, i) => (
          <li key={n.app} className="lock-note" style={{ ["--i" as string]: i }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={n.icon} alt="" />
            <span>
              <span className="lock-note-head">
                <b>{n.title}</b>
                <small>{n.when}</small>
              </span>
              <span className="lock-note-body">{n.body}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="lock-foot">
        <button
          className="lock-round"
          aria-label="Switch day and night"
          onPointerUp={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onToggleNight();
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 2h6l-1 6h3l-7 14 1-10H8z" />
          </svg>
        </button>
        <button className="lock-open" onClick={onUnlock}>
          Swipe up or tap to open
          <span className="home-bar" aria-hidden="true" />
        </button>
        <span className="lock-round ghost" aria-hidden="true" />
      </div>
    </section>
  );
}
