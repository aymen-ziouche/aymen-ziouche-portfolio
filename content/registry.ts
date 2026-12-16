import type { Metadata } from "next";
import { SITE } from "@/lib/seo";

export type Entry = {
  path: string;
  lang: "en" | "fr" | "ar";
  kind: "post" | "work" | "page";
  title: string; // search result title, kept under about 60 characters
  h1: string;
  description: string;
  date: string;
  color: "lamma" | "rekut" | "wajed" | "wergonic" | "easya" | "green";
  og: string;
};
const D = "2026-12-16";

export const entries: Entry[] = [
  { path: "/freelance-developer-annaba", lang: "en", kind: "page", color: "green", og: "Freelance web and mobile developer in Annaba", date: D,
    title: "Freelance web and mobile app developer in Annaba, Algeria", h1: "Freelance web and mobile app developer in Annaba.",
    description: "Aymen Ziouche, freelance developer in Annaba, Algeria: Flutter apps for iOS and Android, websites and business software, in French, Arabic and English." },
  { path: "/hire-flutter-developer", lang: "en", kind: "page", color: "wergonic", og: "Hire a senior Flutter developer", date: D,
    title: "Hire a senior Flutter developer, remote (UTC+1)", h1: "Hire a Flutter developer who ships the whole app.",
    description: "Senior Flutter developer for hire, remote from Algeria (UTC+1). iOS and Android apps, native widgets, Bluetooth, Firebase, store releases. Full-time or contract." },
  { path: "/fr", lang: "fr", kind: "page", color: "lamma", og: "Développeur web et mobile à Annaba", date: D,
    title: "Développeur web et mobile freelance à Annaba | Aymen Ziouche", h1: "Développeur web et mobile freelance à Annaba.",
    description: "Aymen Ziouche, développeur freelance à Annaba : sites web, applications mobiles iOS et Android, logiciels de gestion. En français, arabe et anglais, sur place ou à distance." },
  { path: "/ar", lang: "ar", kind: "page", color: "wajed", og: "Aymen Ziouche, Annaba", date: D,
    title: "مطور مواقع وتطبيقات في عنابة | أيمن زيوش", h1: "مطور مواقع وتطبيقات في عنابة.",
    description: "أيمن زيوش، مطور مستقل (فريلانسر) لمواقع إلكترونية وتطبيقات هاتف في عنابة، الجزائر. تصميم وبرمجة بالعربية والفرنسية والإنجليزية، في عنابة أو عن بعد." },
  { path: "/work/lamma", lang: "en", kind: "work", color: "lamma", og: "Lamma: the whole room plays at once", date: D,
    title: "Lamma: live party games on phones, a case study", h1: "Lamma: the whole room plays at once.",
    description: "How I designed and built Lamma, live games where phones are the controllers and one big screen is the show, in French, English and Algerian Arabic." },
  { path: "/work/rekut", lang: "en", kind: "work", color: "rekut", og: "Rekut: the barbershop notebook, replaced", date: D,
    title: "Rekut: barbershop software, a case study", h1: "Rekut: the barbershop's paper notebook, replaced.",
    description: "How I designed and built Rekut, a counter tablet for barbershops that works out each barber's pay and prepares the accountant's PDFs." },
  { path: "/work/wajed", lang: "en", kind: "work", color: "wajed", og: "Wajed: the customer already knows", date: D,
    title: "Wajed: phone repair shop software, a case study", h1: "Wajed: repair shops without the paper tickets.",
    description: "How I designed and built Wajed, repair software for phone shops in Algeria with customer tracking by WhatsApp, in French, Arabic and English." },
  { path: "/blog/live-games-cloudflare-durable-objects", lang: "en", kind: "post", color: "lamma", og: "One object per room", date: D,
    title: "Live multiplayer with Cloudflare Durable Objects", h1: "One object per room: live games on Cloudflare.",
    description: "How Lamma runs a live quiz for a whole room with one Durable Object: hibernating sockets, batched updates, reconnecting phones and a load test with 300 players." },
  { path: "/blog/flutter-home-screen-widgets", lang: "en", kind: "post", color: "easya", og: "Home screen widgets in a Flutter app", date: D,
    title: "Flutter home screen widgets on iOS and Android", h1: "Home screen widgets in a Flutter app: what Flutter can't do for you.",
    description: "A practical guide to adding native iOS and Android home screen widgets to a Flutter app, and the midnight problem every streak widget hits." },
  { path: "/blog/arabic-french-english-one-app", lang: "en", kind: "post", color: "wajed", og: "Arabic, French and English in one app", date: D,
    title: "RTL web apps: Arabic, French and English together", h1: "Arabic, French and English in one app: what actually breaks.",
    description: "Lessons from shipping a web app in Arabic, French and English: mixed-direction text, prices that flip, Algerian number formats and the CSS that avoids most of it." },
  { path: "/blog/rope-physics-javascript", lang: "en", kind: "post", color: "wergonic", og: "A cable you can pull, in 60 lines", date: D,
    title: "Rope physics in JavaScript with Verlet integration", h1: "A cable you can pull: rope physics in plain JavaScript.",
    description: "How the cable on this site works: a Verlet rope drawn in SVG, pinned to two page elements, that sags, swings when you scroll and sleeps when nothing moves." },
  { path: "/fr/blog/choisir-developpeur-annaba", lang: "fr", kind: "post", color: "green", og: "9 questions avant de payer un développeur", date: D,
    title: "Choisir un développeur en Algérie : 9 questions à poser", h1: "Choisir un développeur : 9 questions à poser avant de payer.",
    description: "Site web ou application : les 9 questions à poser à un développeur à Annaba ou ailleurs en Algérie, et les réponses qui doivent vous inquiéter." },
  { path: "/fr/blog/flutter-ou-natif", lang: "fr", kind: "post", color: "rekut", og: "Flutter ou deux applications natives ?", date: D,
    title: "Flutter ou natif : comment choisir pour votre application", h1: "Flutter ou deux applications natives ?",
    description: "Flutter, natif ou simple site web : comment choisir pour votre projet d'application mobile, expliqué sans jargon par un développeur Flutter." },
];

export const entry = (path: string) => entries.find((e) => e.path === path)!;
export const ogOf = (path: string) => `/og/${path.slice(1).replace(/\//g, "-")}`;

export function metaOf(path: string): Metadata {
  const e = entry(path);
  const images = [{ url: ogOf(path), width: 1200, height: 630, alt: e.og }];
  return {
    title: e.title,
    description: e.description,
    alternates: { canonical: path, types: { "application/rss+xml": "/feed.xml" } },
    openGraph: { type: e.kind === "post" ? "article" : "website", url: SITE + path, siteName: "Aymen Ziouche", title: e.h1, description: e.description, images, locale: { en: "en_US", fr: "fr_FR", ar: "ar_DZ" }[e.lang], ...(e.kind === "post" && { publishedTime: e.date, authors: [SITE] }) },
    twitter: { card: "summary_large_image", title: e.h1, description: e.description, images: [ogOf(path)] },
  };
}
