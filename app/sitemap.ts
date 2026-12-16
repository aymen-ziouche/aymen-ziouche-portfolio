import type { MetadataRoute } from "next";
import { entries } from "@/content/registry";
import { SITE, homes } from "@/lib/seo";

const trio = Object.fromEntries(Object.entries(homes).filter(([k]) => k !== "x-default").map(([k, v]) => [k, SITE + (v === "/" ? "" : v)]));

export default function sitemap(): MetadataRoute.Sitemap {
  const at = "2026-12-16";
  return [
    { url: SITE, lastModified: at, alternates: { languages: trio } },
    ...entries.map((e) => ({ url: SITE + e.path, lastModified: e.date, ...(e.path === "/fr" || e.path === "/ar" ? { alternates: { languages: trio } } : {}) })),
    { url: `${SITE}/blog`, lastModified: at },
    { url: `${SITE}/fr/blog`, lastModified: at },
    { url: `${SITE}/barbiers`, lastModified: at },
  ];
}
