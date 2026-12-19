import type { MetadataRoute } from "next";
import { AUDIENCES, PLAYBOOKS, useCasePath } from "./use-cases";
import { SITE } from "./seo";

/** Use case pages (audience plans and playbooks), spread into app/sitemap.ts. */
export const useCasesSitemap: MetadataRoute.Sitemap = [
  { url: `${SITE}/use-cases`, changeFrequency: "monthly", priority: 0.8 },
  ...AUDIENCES.map((a) => ({ url: SITE + useCasePath(a.slug), changeFrequency: "monthly" as const, priority: 0.7 })),
  ...PLAYBOOKS.map((p) => ({ url: SITE + useCasePath(p.slug), changeFrequency: "monthly" as const, priority: 0.7 })),
];
