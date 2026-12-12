import type { MetadataRoute } from "next";
import { CV_PAGES, cvPath } from "./cv-data";
import { SITE } from "./seo";

/** CV template landing pages, spread into app/sitemap.ts. */
export const cvSitemap: MetadataRoute.Sitemap = [
  { url: `${SITE}/cv-templates`, changeFrequency: "monthly", priority: 0.8 },
  ...CV_PAGES.map((p) => ({ url: SITE + cvPath(p.slug), changeFrequency: "monthly" as const, priority: 0.7 })),
];
