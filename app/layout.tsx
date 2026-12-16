import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-b",
  display: "swap",
});

const title = "Aymen Ziouche | Mobile & full-stack engineer";
const description =
  "Tap here, it happens there. Aymen Ziouche designs and builds apps where one person taps a screen and somebody else's changes. Senior mobile and full-stack engineer in Annaba, Algeria. Open to roles and projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ziouche.dev"),
  title,
  description,
  keywords: [
    "Aymen Ziouche",
    "Flutter developer",
    "Senior Flutter engineer",
    "Mobile engineer",
    "Full-stack developer",
    "Freelance app developer",
    "Algeria",
    "Annaba",
  ],
  authors: [{ name: "Aymen Ziouche", url: "https://ziouche.dev" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "https://ziouche.dev",
    siteName: "Aymen Ziouche",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#ffc400", viewportFit: "cover" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aymen Ziouche",
  url: "https://ziouche.dev",
  jobTitle: "Senior Mobile & Full-stack Engineer",
  email: "mailto:aymen@ziouche.dev",
  address: { "@type": "PostalAddress", addressLocality: "Annaba", addressCountry: "DZ" },
  sameAs: ["https://github.com/aymen-ziouche", "https://www.linkedin.com/in/aymen-ziouche"],
  knowsAbout: ["Flutter", "Dart", "Firebase", "iOS", "Android", "Next.js", "SvelteKit", "TypeScript", "Postgres"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={display.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
