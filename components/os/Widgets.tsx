"use client";

import { useEffect, useRef, useState } from "react";

/* ---------------------------------------------------------------- availability */
export function AvailWidget({ onHire, onBuild }: { onHire: () => void; onBuild: () => void }) {
  return (
    <div className="w w-avail">
      <p className="w-avail-top">
        <i aria-hidden="true" /> Available now
      </p>
      <p className="w-avail-text">Senior mobile and full-stack engineer. Remote from Annaba, UTC+1.</p>
      <div className="w-avail-btns">
        <button onClick={onHire}>Hire me</button>
        <button className="alt" onClick={onBuild}>
          Start a project
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Wajed ticket */
const statuses = ["Received", "Diagnosing", "Repairing", "Ready to collect"];
export function TicketWidget({ onOpen }: { onOpen: () => void }) {
  const [s, setS] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setS(3);
    const id = setInterval(() => setS((v) => (v + 1) % 4), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <button className="w w-ticket" onClick={onOpen} aria-label="Open Wajed">
      <span className="w-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/os/icons/wajed.webp" alt="" /> Wajed
      </span>
      <span className="tk-no">#1077</span>
      <span className="tk-dev">Rania S. · iPhone 11, Face ID</span>
      <span className={`tk-st s${s}`} aria-live="off">
        {statuses[s]}
      </span>
      <span className="tk-bars" aria-hidden="true">
        {statuses.map((_, i) => (
          <i key={i} className={i <= s ? "on" : ""} />
        ))}
      </span>
      <span className="tk-foot">
        <span>4,500 DA</span>
        <span>Live in the shop</span>
      </span>
    </button>
  );
}

/* ---------------------------------------------------------------- Riwaya vinyl */
export function VinylWidget({ playing, setPlaying }: { playing: boolean; setPlaying: (p: boolean) => void }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    if (playing) a.play().catch(() => setPlaying(false));
    else a.pause();
  }, [playing, setPlaying]);
  return (
    <div className={`w w-vinyl${playing ? " play" : ""}`}>
      <span className="w-head light">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/os/icons/riwaya.webp" alt="" /> Riwaya Coffee
      </span>
      <span className="disc" aria-hidden="true">
        <i />
      </span>
      <span className="arm" aria-hidden="true" />
      <span className="vn-text">
        <b>Thursday night, live</b>
        <span>Recorded at the café I built a site for</span>
      </span>
      <button className="vn-play" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play the recording"}>
        {playing ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.5v15l13-7.5z" />
          </svg>
        )}
      </button>
      <audio ref={audio} src="/os/thursday.mp3" preload="none" loop onEnded={() => setPlaying(false)} />
    </div>
  );
}

/* ---------------------------------------------------------------- Wergonic sensor */
export function SensorWidget({ onOpen }: { onOpen: () => void }) {
  const [pts, setPts] = useState<number[]>([]);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const value = (ms: number) => {
      const t = ms / 900;
      return 48 + Math.sin(t) * 16 + Math.sin(t * 2.7) * 5;
    };
    // seed with the last 32 readings so the graph starts full
    const now = Date.now();
    setPts(Array.from({ length: 32 }, (_, i) => value(now - (31 - i) * 260)));
    if (still) return;
    const id = setInterval(() => setPts((p) => [...p, value(Date.now())].slice(-32)), 260);
    return () => clearInterval(id);
  }, []);
  const last = pts.length ? Math.round(pts[pts.length - 1]) : 52;
  const risky = last > 60;
  return (
    <button className="w w-sensor" onClick={onOpen} aria-label="Open Wergonic">
      <span className="w-head light">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/os/icons/wergonic.webp" alt="" /> Wergonic<span className="detail">&nbsp;· left arm</span>
      </span>
      <span className={`sn-val${risky ? " risky" : ""}`}>{last}°</span>
      <svg className="sn-graph" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" x2="100" y1={40 - (60 - 20)} y2={40 - (60 - 20)} className="sn-limit" />
        <polyline points={pts.map((v, i) => `${(i * 100) / 31},${40 - (v - 20)}`).join(" ")} />
      </svg>
      <span className="sn-note">{risky ? "Above 60°, logged" : "Bluetooth sensor, live"}</span>
    </button>
  );
}

/* ---------------------------------------------------------------- EasyA */
export function EasyAWidget({ onOpen }: { onOpen: () => void }) {
  return (
    <button className="w w-easya" onClick={onOpen} aria-label="Open EasyA">
      <span className="w-head light">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/os/icons/easya.webp" alt="" /> EasyA · at work
      </span>
      <span className="ea-big">1M+</span>
      <span className="ea-small">downloads of the Flutter app I owned, streak widgets included</span>
    </button>
  );
}

/* ---------------------------------------------------------------- weather */
const codes: [number, string, string][] = [
  [0, "Clear", "sun"],
  [3, "Partly cloudy", "cloud"],
  [48, "Fog", "cloud"],
  [67, "Rain", "rain"],
  [77, "Snow", "cloud"],
  [82, "Showers", "rain"],
  [99, "Storm", "rain"],
];
export type Weather = { temp: number; code: number; hi: number; lo: number; day: boolean } | null;

export function useAnnabaWeather(): Weather {
  const [w, setW] = useState<Weather>(null);
  useEffect(() => {
    const url =
      "https://api.open-meteo.com/v1/forecast?latitude=36.9&longitude=7.77&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=Africa%2FAlgiers";
    let alive = true;
    const load = (tries: number): Promise<unknown> =>
      fetch(url)
        .then((r) => r.json())
        .then((d) => {
          if (!alive) return;
          setW({
            temp: d.current.temperature_2m,
            code: d.current.weather_code,
            day: !!d.current.is_day,
            hi: d.daily.temperature_2m_max[0],
            lo: d.daily.temperature_2m_min[0],
          });
        })
        .catch(() => tries > 0 && alive && setTimeout(() => load(tries - 1), 2500));
    load(1);
    return () => {
      alive = false;
    };
  }, []);
  return w;
}

export function WeatherWidget({ w, night }: { w: Weather; night: boolean }) {
  const label = w ? (codes.find(([c]) => w.code <= c) ?? codes[0])[1] : "Annaba";
  const kind = w ? (codes.find(([c]) => w.code <= c) ?? codes[0])[2] : "sun";
  return (
    <div className={`w w-weather ${night ? "night" : ""}`}>
      <span className="wt-city">Annaba</span>
      <span className="wt-temp">{w ? `${Math.round(w.temp)}°` : night ? "Night" : "Sunny"}</span>
      <span className="wt-icon" aria-hidden="true">
        {kind === "sun" && !night && <i className="sun" />}
        {kind === "sun" && night && <i className="moon" />}
        {kind !== "sun" && <i className="cloud" />}
      </span>
      <span className="wt-desc">
        {w ? `${night && label === "Clear" ? "Clear night" : label}  H:${Math.round(w.hi)}° L:${Math.round(w.lo)}°` : "Where I work from"}
      </span>
    </div>
  );
}
