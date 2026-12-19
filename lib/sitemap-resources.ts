import type { MetadataRoute } from "next";
import { LAST_REVIEWED, RESOURCES } from "./resources";
import { SITE } from "./seo";

/** /resources and one page per category. Spread into app/sitemap.ts. */
export const resourcesSitemap: MetadataRoute.Sitemap = [
  { url: `${SITE}/resources`, lastModified: LAST_REVIEWED, changeFrequency: "monthly", priority: 0.8 },
  ...RESOURCES.map((c) => ({
    url: `${SITE}/resources/${c.slug}`,
    lastModified: LAST_REVIEWED,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  })),
];
