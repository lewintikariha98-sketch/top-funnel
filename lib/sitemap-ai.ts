import type { MetadataRoute } from "next";
import { SITE } from "./seo";
import { PROMPTS, promptPath } from "./ai-prompts";
import { PLAYBOOKS, playbookPath } from "./ai-automations";

/** AI and automation pages, spread into app/sitemap.ts. */
export const aiSitemap: MetadataRoute.Sitemap = [
  { url: `${SITE}/ai`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${SITE}/ai/prompts`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${SITE}/ai/prompt-builder`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE}/ai/automations`, changeFrequency: "monthly", priority: 0.7 },
  { url: `${SITE}/ai/tools`, changeFrequency: "monthly", priority: 0.6 },
  ...PROMPTS.map((p) => ({ url: SITE + promptPath(p.slug), changeFrequency: "monthly" as const, priority: 0.6 })),
  ...PLAYBOOKS.map((p) => ({ url: SITE + playbookPath(p.slug), changeFrequency: "monthly" as const, priority: 0.6 })),
];
