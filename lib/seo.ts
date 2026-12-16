import type { Metadata, Viewport } from "next";
import { GITHUB, LINKEDIN } from "./content";

export const SITE = "https://ziouche.dev";

export const base: Metadata = {
  metadataBase: new URL(SITE),
  authors: [{ name: "Aymen Ziouche", url: SITE }],
  creator: "Aymen Ziouche",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};
export const view: Viewport = { themeColor: "#ffc400", viewportFit: "cover" };

/** The three home pages are the same person for three audiences. */
export const homes = { en: "/", fr: "/fr", ar: "/ar", "x-default": "/" };

export const person = {
  "@type": "Person",
  "@id": `${SITE}/#aymen`,
  name: "Aymen Ziouche",
  alternateName: "أيمن زيوش",
  url: SITE,
  image: `${SITE}/icon-512.png`,
  jobTitle: "Freelance web and mobile app developer",
  telephone: "+213699956323",
  description: "Freelance web and mobile app developer in Annaba, Algeria. Senior Flutter engineer. Maker of Lamma, Rekut, Wajed and Partance.",
  email: "mailto:aymen@ziouche.dev",
  address: { "@type": "PostalAddress", addressLocality: "Annaba", addressCountry: "DZ" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Badji Mokhtar University, Annaba" },
  knowsLanguage: ["en", "fr", "ar"],
  knowsAbout: ["Flutter", "Dart", "iOS widgets", "Android", "Bluetooth Low Energy", "Firebase", "TypeScript", "Next.js", "SvelteKit", "Postgres", "Cloudflare Workers"],
  sameAs: [GITHUB, LINKEDIN],
};

/** The same business on every language page, so search engines see one, not three. */
export const service = {
  "@type": "ProfessionalService",
  "@id": `${SITE}/#service`,
  name: "Aymen Ziouche, web and mobile app developer",
  url: SITE,
  image: `${SITE}/og.png`,
  email: "mailto:aymen@ziouche.dev",
  telephone: "+213699956323",
  address: { "@type": "PostalAddress", addressLocality: "Annaba", addressCountry: "DZ" },
  areaServed: ["Annaba", "Algeria", "Worldwide"],
  availableLanguage: ["fr", "ar", "en"],
  founder: { "@id": `${SITE}/#aymen` },
};

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
export const crumbs = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })),
});
