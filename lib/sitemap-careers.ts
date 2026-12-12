import type { MetadataRoute } from "next";
import { ROLES } from "./career-data";
import { SITE } from "./seo";

/** /careers and one guide per role. Spread into app/sitemap.ts. */
export const careerSitemap: MetadataRoute.Sitemap = [
  { url: `${SITE}/careers`, changeFrequency: "monthly", priority: 0.8 },
  ...ROLES.map((r) => ({
    url: `${SITE}/careers/${r.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  })),
];
