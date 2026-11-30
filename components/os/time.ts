"use client";

import { useEffect, useState } from "react";

export type AnnabaNow = { hh: string; mm: string; hour: number; date: string } | null;

function read(): NonNullable<AnnabaNow> {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Algiers",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const hh = parts.find((p) => p.type === "hour")!.value;
  const mm = parts.find((p) => p.type === "minute")!.value;
  const date = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Algiers",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(now);
  return { hh, mm, hour: Number(hh), date };
}

/** Annaba's local time; null on the server so markup doesn't mismatch. */
export function useAnnabaTime(): AnnabaNow {
  const [t, setT] = useState<AnnabaNow>(null);
  useEffect(() => {
    setT(read());
    const id = setInterval(() => setT(read()), 5000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export const isNightHour = (h: number) => h < 6 || h >= 19;
