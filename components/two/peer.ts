"use client";
import type { Action, Active, State } from "./state";

/** What crosses the wire between this page and a visitor's own phone. */
export type Wire =
  | { t: "act"; a: Action }
  | { t: "key" }
  | { t: "state"; near: State; active: Active; hero: number }
  | { t: "peer"; on: boolean };

export function relayUrl(): string | null {
  const set = process.env.NEXT_PUBLIC_RELAY;
  if (set) return set;
  if (typeof window === "undefined" || process.env.NODE_ENV === "production") return null;
  return `ws://${window.location.hostname}:8790`;
}

export function connect(room: string, role: "screen" | "phone", on: (m: Wire) => void, status: (s: "open" | "closed") => void) {
  const base = relayUrl();
  if (!base) return null;
  let ws: WebSocket;
  let dead = false;
  let tries = 0;
  let timer: ReturnType<typeof setTimeout>;
  const open = () => {
    ws = new WebSocket(`${base}/r/${room}?role=${role}`);
    ws.onopen = () => {
      tries = 0;
      status("open");
    };
    ws.onmessage = (e) => {
      try {
        on(JSON.parse(String(e.data)));
      } catch {}
    };
    ws.onclose = () => {
      status("closed");
      if (!dead && tries++ < 6) timer = setTimeout(open, 600 * tries);
    };
  };
  open();
  return {
    send: (m: Wire) => ws.readyState === WebSocket.OPEN && ws.send(JSON.stringify(m)),
    close: () => {
      dead = true;
      clearTimeout(timer);
      ws.close();
    },
  };
}

export const newRoom = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => (b % 36).toString(36)).join("");
