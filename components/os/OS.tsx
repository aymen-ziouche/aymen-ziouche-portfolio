"use client";

import { useCallback, useEffect, useState } from "react";
import "./os.css";
import { allApps, type App } from "@/lib/content";
import Wallpaper from "./Wallpaper";
import StatusBar, { type IslandState } from "./StatusBar";
import Lock from "./Lock";
import Home from "./Home";
import AppWindow from "./AppWindow";
import ProjectPage from "./apps/ProjectPage";
import ResumePage from "./apps/ResumePage";
import StudioPage from "./apps/StudioPage";
import MessagesPage from "./apps/MessagesPage";
import { useAnnabaWeather } from "./Widgets";
import { isNightHour, useAnnabaTime } from "./time";

type Open = { app: App; from: DOMRect | null; closing: boolean };

export default function OS({ startApp }: { startApp?: string }) {
  const now = useAnnabaTime();
  const weather = useAnnabaWeather();
  const [night, setNight] = useState(false);
  const [manual, setManual] = useState(false);
  const [phase, setPhase] = useState<"lock" | "unlocking" | "home">("lock");
  const [entering, setEntering] = useState(false);
  const [open, setOpen] = useState<Open | null>(null);
  const [island, setIsland] = useState<IslandState>("idle");
  const [playing, setPlaying] = useState(false);

  // day or night follows Annaba's clock until someone flips it
  useEffect(() => {
    if (now && !manual) setNight(isNightHour(now.hour));
  }, [now, manual]);

  const toggleNight = useCallback(() => {
    setManual(true);
    setNight((v) => !v);
  }, []);

  const unlock = useCallback(() => {
    setPhase((p) => {
      if (p !== "lock") return p;
      sessionStorage.setItem("az-unlocked", "1");
      setTimeout(() => {
        setPhase("home");
        setEntering(true);
        setTimeout(() => setEntering(false), 900);
        setTimeout(() => setIsland("available"), 700);
        setTimeout(() => setIsland((s) => (s === "available" ? "idle" : s)), 5200);
      }, 380);
      return "unlocking";
    });
  }, []);

  const openApp = useCallback((id: string, from: HTMLElement | null) => {
    const app = allApps.find((a) => a.id === id);
    if (!app) return;
    const el = from?.tagName === "IMG" ? from : from?.querySelector("img") ?? from;
    setOpen({ app, from: el ? el.getBoundingClientRect() : null, closing: false });
    if (window.location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
  }, []);

  // switch straight to another app from inside one (e.g. "More by Aymen")
  const switchApp = useCallback(
    (id: string) => {
      const app = allApps.find((a) => a.id === id);
      if (!app) return;
      setOpen({ app, from: null, closing: false });
      history.replaceState(null, "", `#${id}`);
    },
    [],
  );

  const close = useCallback(() => {
    setOpen((o) => (o ? { ...o, closing: true } : o));
    if (window.location.hash) history.replaceState(null, "", window.location.pathname);
  }, []);

  // first load: deep links and return visits skip the lock screen
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const target = allApps.some((a) => a.id === hash) ? hash : startApp;
    const seen = sessionStorage.getItem("az-unlocked") === "1";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (target || seen || still) {
      setPhase("home");
      if (target) {
        const app = allApps.find((a) => a.id === target)!;
        setOpen({ app, from: null, closing: false });
      }
    } else {
      // nobody gets stuck on the lock screen
      const t = setTimeout(unlock, 6500);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // browser back/forward opens and closes apps
  useEffect(() => {
    const pop = () => {
      const id = window.location.hash.slice(1);
      const app = allApps.find((a) => a.id === id);
      if (app) setOpen({ app, from: null, closing: false });
      else setOpen((o) => (o ? { ...o, closing: true } : o));
    };
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);

  const locked = phase !== "home";
  // light apps need a dark status bar, like iOS
  const k = open && !open.closing ? open.app.kind : null;
  const darkStatus = k === "studio" || (!night && (k === "project" || k === "messages"));
  // drawn inside the wallpaper, behind the basilica: the clock on the lock screen, my name at home
  const clock = (
    <div className={`slot ${locked ? "is-lock" : "is-home"}`}>
      <div className="slot-lock">
        <p className="slot-date">{now ? `${now.date}, Annaba` : "Annaba, Algeria"}</p>
        <p className="clock">
          {now ? (
            <>
              {now.hh}
              <span className="colon">:</span>
              {now.mm}
            </>
          ) : (
            "\u00a0"
          )}
        </p>
      </div>
      <div className="slot-home">
        <p className="slot-tag">Mobile and full-stack engineer</p>
        <p className="slot-name">
          Aymen
          <br />
          Ziouche
        </p>
      </div>
    </div>
  );

  return (
    <div className={`os${night ? " night" : ""}${locked ? " is-locked" : ""}${darkStatus ? " status-dark" : ""}`}>
      <Wallpaper night={night} dim={!locked} clock={clock} />

      <StatusBar
        now={now}
        night={night}
        onToggleNight={toggleNight}
        island={island}
        setIsland={setIsland}
        playing={playing}
        onHire={() => openApp("resume", document.querySelector('[data-icon="resume"]'))}
        temp={weather?.temp ?? null}
      />

      {!locked && (
        <Home
          entering={entering}
          behind={!!open && !open.closing}
          night={night}
          playing={playing}
          setPlaying={setPlaying}
          weather={weather}
          openApp={openApp}
        />
      )}

      {locked && <Lock leaving={phase === "unlocking"} onUnlock={unlock} onToggleNight={toggleNight} />}

      {open && (
        <AppWindow
          key={open.app.id}
          app={open.app}
          from={open.from}
          closing={open.closing}
          onClose={close}
          onClosed={() => setOpen(null)}
        >
          {open.app.kind === "project" && <ProjectPage app={open.app} openApp={switchApp} />}
          {open.app.kind === "resume" && <ResumePage openApp={switchApp} />}
          {open.app.kind === "studio" && <StudioPage openApp={switchApp} />}
          {open.app.kind === "messages" && <MessagesPage />}
        </AppWindow>
      )}
    </div>
  );
}
