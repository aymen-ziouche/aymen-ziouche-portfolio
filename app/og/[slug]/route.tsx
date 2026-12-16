import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { entries, ogOf } from "@/content/registry";

export const dynamic = "force-static";
export const dynamicParams = false;
const colors = { lamma: ["#ffc400", "#14105e"], rekut: ["#0b1030", "#ffffff"], wajed: ["#ff6a2c", "#1b0d05"], wergonic: ["#19bdf5", "#04222e"], easya: ["#b9a5ff", "#1a0f45"], green: ["#2fe07a", "#052012"] };

const cards = [...entries.map((e) => ({ slug: ogOf(e.path).slice(4), og: e.og, color: e.color })), { slug: "barbiers", og: "Le site de votre barbershop", color: "rekut" as const }];
export const generateStaticParams = () => cards.map(({ slug }) => ({ slug }));

/** Share image: the page's title at both ends of the cable. */
export async function GET(_: Request, { params }: { params: { slug: string } }) {
  const e = cards.find((x) => x.slug === params.slug)!;
  const [bg, ink] = colors[e.color];
  const font = await readFile(join(process.cwd(), "lib/wide.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: bg, color: ink, padding: "64px 70px", fontFamily: "Wide" }}>
        <div style={{ fontSize: e.og.length > 32 ? 80 : 96, lineHeight: 1.05, letterSpacing: "-0.025em", maxWidth: 1040, display: "flex" }}>{e.og}</div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 34 }}>
          <svg width="84" height="84" viewBox="0 0 64 64">
            <path d="M15 18H46L18 46H49" fill="none" stroke={ink} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx="13" cy="18" r="10" fill={ink} />
            <circle cx="51" cy="46" r="10" fill={ink} />
          </svg>
          <span style={{ marginLeft: 24 }}>ziouche.dev</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Wide", data: font, weight: 400 }] },
  );
}
