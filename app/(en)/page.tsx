import type { Metadata } from "next";
import TwoPage from "@/components/two/TwoPage";
import { Ld } from "@/components/Shell";
import { SITE, graph, homes, person, service } from "@/lib/seo";

const title = "Aymen Ziouche, mobile and web developer in Annaba, Algeria";
const description =
  "Freelance web and mobile app developer in Annaba, Algeria, and senior Flutter engineer. Try five of my apps live on the page, then hire me or start a project.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/", languages: homes },
  openGraph: { type: "website", url: SITE, siteName: "Aymen Ziouche", title, description, locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Tap here. It happens there." }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

const app = (name: string, url: string, description: string, category: string) => ({ "@type": "SoftwareApplication", name, url, description, applicationCategory: category, operatingSystem: "Web", creator: { "@id": person["@id"] } });

export default function Home() {
  return (
    <>
      <Ld
        data={graph(
          person,
          service,
          { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: "Aymen Ziouche", inLanguage: ["en", "fr", "ar"], publisher: { "@id": person["@id"] } },
          { "@type": "ProfilePage", "@id": `${SITE}/#page`, url: SITE, name: title, isPartOf: { "@id": `${SITE}/#site` }, mainEntity: { "@id": person["@id"] } },
          app("Lamma", "https://lamma.ziouche.dev", "Live games for a room, with phones as controllers.", "GameApplication"),
          app("Rekut", "https://rekut-app.vercel.app", "Counter tablet and owner's book for barbershops.", "BusinessApplication"),
          app("Wajed", "https://wajed-dz.vercel.app", "Repair tickets and customer tracking for phone repair shops.", "BusinessApplication"),
        )}
      />
      <TwoPage />
    </>
  );
}
