import { entries } from "@/content/registry";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";
const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = entries
    .filter((e) => e.kind === "post")
    .map((e) => `<item><title>${x(e.h1)}</title><link>${SITE}${e.path}</link><guid>${SITE}${e.path}</guid><pubDate>${new Date(e.date).toUTCString()}</pubDate><description>${x(e.description)}</description></item>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Aymen Ziouche</title><link>${SITE}/blog</link><atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/><description>Notes on building apps and websites.</description>${items}</channel></rss>`,
    { headers: { "content-type": "application/rss+xml; charset=utf-8" } },
  );
}
