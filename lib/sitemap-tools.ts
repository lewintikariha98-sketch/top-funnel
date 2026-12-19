import type { MetadataRoute } from "next";
import { TOOLS, toolPath } from "./tools";
import { SITE } from "./seo";

/** Free marketing tool pages, spread into app/sitemap.ts. */
export const toolsSitemap: MetadataRoute.Sitemap = [
  { url: `${SITE}/tools`, changeFrequency: "monthly", priority: 0.8 },
  ...TOOLS.map((t) => ({ url: SITE + toolPath(t.slug), changeFrequency: "monthly" as const, priority: 0.7 })),
];
