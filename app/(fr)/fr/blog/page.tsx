import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";

const title = "Blog : sites web et applications en Algérie | Aymen Ziouche";
const description = "Conseils d'un développeur d'Annaba pour votre site web ou votre application : choisir un développeur, comparer les devis, Flutter ou natif.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/fr/blog", languages: { en: "/blog", fr: "/fr/blog" }, types: { "application/rss+xml": "/feed.xml" } }, openGraph: { title, description, url: "/fr/blog", locale: "fr_FR", images: ["/og.png"] } };

export default function Page() {
  return <BlogIndex lang="fr" path="/fr/blog" title="Avant de faire un site ou une application." say="Des réponses simples aux questions qu'on me pose avant de commencer un projet." />;
}
