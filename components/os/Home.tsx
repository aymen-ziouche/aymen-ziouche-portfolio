"use client";

import { allApps, EMAIL, GITHUB, LINKEDIN } from "@/lib/content";
import { AvailWidget, EasyAWidget, SensorWidget, TicketWidget, VinylWidget, WeatherWidget, type Weather } from "./Widgets";

type Props = {
  entering: boolean;
  behind: boolean;
  night: boolean;
  playing: boolean;
  setPlaying: (p: boolean) => void;
  weather: Weather;
  openApp: (id: string, from: HTMLElement | null) => void;
};

const gridIcons = ["wajed", "riwaya", "easya", "wergonic", "adoptini", "mersisse", "resume", "studio"];

export default function Home({ entering, behind, night, playing, setPlaying, weather, openApp }: Props) {
  const app = (id: string) => allApps.find((a) => a.id === id)!;
  const byId = (id: string) => document.querySelector<HTMLElement>(`[data-icon="${id}"]`);

  // every tile gets an index so the unlock animation can fly them in one after another
  let n = 0;
  const tile = () => ({ ["--n" as string]: n++ });

  return (
    <main className={`home${entering ? " entering" : ""}${behind ? " behind" : ""}`} aria-label="Home screen">
      <div className="grid">
        <div className="g-avail t" style={tile()}>
          <AvailWidget onHire={() => openApp("resume", byId("resume"))} onBuild={() => openApp("messages", byId("messages"))} />
        </div>
        <div className="g-ticket t" style={tile()}>
          <TicketWidget onOpen={() => openApp("wajed", byId("wajed"))} />
        </div>
        <div className="g-easyaw t" style={tile()}>
          <EasyAWidget onOpen={() => openApp("easya", byId("easya"))} />
        </div>
        <div className="g-weather t" style={tile()}>
          <WeatherWidget w={weather} night={night} />
        </div>
        <div className="g-sensor t" style={tile()}>
          <SensorWidget onOpen={() => openApp("wergonic", byId("wergonic"))} />
        </div>
        <div className="g-vinyl t" style={tile()}>
          <VinylWidget playing={playing} setPlaying={setPlaying} />
        </div>
        {gridIcons.map((id) => {
          const a = app(id);
          return (
            <button
              key={id}
              className={`icon g-${id} t`}
              style={tile()}
              data-icon={id}
              onClick={(e) => openApp(id, e.currentTarget.querySelector("img"))}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.icon} alt="" />
              <span>{a.name}</span>
            </button>
          );
        })}
      </div>

      <nav className="dock t" style={tile()} aria-label="Dock">
        <button className="icon" data-icon="messages" onClick={(e) => openApp("messages", e.currentTarget.querySelector("img"))}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/os/icons/messages.webp" alt="" />
          <span>Messages</span>
        </button>
        <a className="icon" href={`mailto:${EMAIL}`}>
          <span className="sys mail" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <rect x="3" y="6" width="18" height="13" rx="2.5" />
              <path d="m4 8 8 6 8-6" />
            </svg>
          </span>
          <span>Mail</span>
        </a>
        <a className="icon" href={GITHUB} target="_blank" rel="noopener noreferrer">
          <span className="sys gh" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
            </svg>
          </span>
          <span>GitHub</span>
        </a>
        <a className="icon" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
          <span className="sys li" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M6.5 9.5h-3v10h3zM5 8a1.7 1.7 0 1 0 0-3.4A1.7 1.7 0 0 0 5 8Zm4 1.5v10h3v-5.3c0-1.4.5-2.4 1.9-2.4 1.3 0 1.6 1 1.6 2.4v5.3h3v-6c0-2.9-1.5-4.2-3.6-4.2-1.6 0-2.4.8-2.9 1.5V9.5z" />
            </svg>
          </span>
          <span>LinkedIn</span>
        </a>
      </nav>
    </main>
  );
}
