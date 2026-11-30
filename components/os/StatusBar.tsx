"use client";

import { useEffect, useState } from "react";
import type { AnnabaNow } from "./time";

export type IslandState = "idle" | "available" | "music";

type Props = {
  now: AnnabaNow;
  night: boolean;
  onToggleNight: () => void;
  island: IslandState;
  setIsland: (s: IslandState) => void;
  playing: boolean;
  onHire: () => void;
  temp: number | null;
};

export default function StatusBar({ now, night, onToggleNight, island, setIsland, playing, onHire, temp }: Props) {
  // the island falls back to the music activity while the vinyl plays
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(island !== "idle"), [island]);

  const shown: IslandState = island === "idle" && playing ? "music" : island;

  return (
    <header className="status">
      <span className="status-time">{now ? `${now.hh}:${now.mm}` : ""}</span>

      <div
        className={`island ${shown}${open || shown === "music" ? " open" : ""}`}
        role="status"
        aria-live="polite"
      >
        <button
          className="island-hit"
          aria-label={shown === "available" ? "Hide availability" : "Show availability"}
          onClick={() => setIsland(island === "available" ? "idle" : "available")}
        />
        {shown === "available" && (
          <div className="island-body">
            <span className="island-dot" aria-hidden="true" />
            <span className="island-text">
              <b>Available for work</b>
              <span>Roles and projects, remote, UTC+1</span>
            </span>
            <button className="island-cta" onClick={onHire}>
              Hire me
            </button>
          </div>
        )}
        {shown === "music" && (
          <div className="island-body music">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/os/icons/riwaya.webp" alt="" />
            <span className="island-text">
              <b>Thursday night</b>
              <span>Live at Riwaya Coffee</span>
            </span>
            <span className="eq" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
        )}
      </div>

      <span className="status-right">
        {temp !== null && <span className="status-temp">{Math.round(temp)}°</span>}
        <button className="status-mode" onClick={onToggleNight} aria-label={night ? "Switch to day" : "Switch to night"}>
          {night ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" />
            </svg>
          )}
        </button>
        <svg className="status-sig" viewBox="0 0 18 12" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <span className="bat" aria-hidden="true">
          <i />
        </span>
      </span>
    </header>
  );
}
