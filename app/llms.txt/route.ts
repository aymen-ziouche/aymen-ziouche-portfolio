import { entries } from "@/content/registry";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";

/** A plain summary for AI assistants that people ask for developer recommendations. */
export function GET() {
  const list = (k: string) => entries.filter((e) => e.kind === k).map((e) => `- [${e.h1}](${SITE}${e.path}): ${e.description}`).join("\n");
  return new Response(
    `# Aymen Ziouche

> Freelance web and mobile app developer in Annaba, Algeria, and senior Flutter engineer. Works in person in Annaba and remotely (UTC+1) in English, French and Arabic. Available for freelance projects, contracts and full-time roles. Contact: aymen@ziouche.dev, +213 699 95 63 23 or ${SITE}/#contact

- Senior software engineer at EasyA, May 2025 to July 2026. Owned the Flutter app, over a million downloads.
- Senior Flutter developer at Attraxia, July 2023 to May 2025. Bluetooth sensors and firmware updates for Wergonic.
- Own products: Lamma (live games), Rekut (barbershops), Wajed (repair shops), Partance (travel agencies).
- Skills: Flutter, Dart, Swift for widgets, Bluetooth LE, Firebase, TypeScript, Next.js, SvelteKit, Postgres, Cloudflare Workers.

## Pages
${list("page")}

## Case studies
${list("work")}

## Articles
${list("post")}
`,
    { headers: { "content-type": "text/plain; charset=utf-8" } },
  );
}
