import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";

const title = "Blog: notes on building apps | Aymen Ziouche";
const description = "Notes by a mobile and web developer: Flutter, live multiplayer, Arabic interfaces and animation, each taken from something I built.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/blog", languages: { en: "/blog", fr: "/fr/blog" }, types: { "application/rss+xml": "/feed.xml" } }, openGraph: { title, description, url: "/blog", images: ["/og.png"] } };

export default function Page() {
  return <BlogIndex lang="en" path="/blog" title="What I learned building it." say="Short, practical notes from the apps I make. Each one starts with a problem I had to solve." />;
}
