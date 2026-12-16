"use client";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// /stats carries a private key and /p a pairing code in the address: never report those
const clean = (e: BeforeSendEvent) => (/\/(stats|p)\b/.test(new URL(e.url).pathname) ? null : { ...e, url: e.url.split("#")[0] });
export default function VercelStats() {
  return <Analytics beforeSend={clean} />;
}
