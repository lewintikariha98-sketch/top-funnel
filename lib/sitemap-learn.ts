import type { MetadataRoute } from "next";
import { TERMS } from "./glossary";
import { CASES } from "./practice";
import { SITE } from "./seo";

/** Glossary terms and practice cases, spread into app/sitemap.ts. */
export const learnSitemap: MetadataRoute.Sitemap = [
  { url: `${SITE}/glossary`, changeFrequency: "monthly", priority: 0.8 },
  ...TERMS.map((t) => ({ url: `${SITE}/glossary/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  { url: `${SITE}/practice`, changeFrequency: "monthly", priority: 0.8 },
  ...CASES.map((c) => ({ url: `${SITE}/practice/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
];
