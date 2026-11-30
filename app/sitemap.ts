import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/hire", "/build", "/v2"].map((path) => ({
    url: `https://ziouche.dev${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path ? 0.8 : 1,
  }));
}
