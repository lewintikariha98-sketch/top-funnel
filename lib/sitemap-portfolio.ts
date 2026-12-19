import type { MetadataRoute } from "next";
import { publishedHandles, portfolioPath } from "./portfolio";
import { SITE } from "./seo";

/** /portfolio, /talent and every published student portfolio, spread into app/sitemap.ts. */
export async function portfolioSitemap(): Promise<MetadataRoute.Sitemap> {
  const base: MetadataRoute.Sitemap = [
    { url: `${SITE}/portfolio`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/talent`, changeFrequency: "daily", priority: 0.6 },
  ];
  try {
    const rows = await publishedHandles();
    return [
      ...base,
      ...rows.map((r) => ({
        url: SITE + portfolioPath(r.handle),
        ...(r.updated_at ? { lastModified: new Date(r.updated_at) } : {}),
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ];
  } catch {
    return base;
  }
}
