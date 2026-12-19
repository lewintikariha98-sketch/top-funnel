import type { MetadataRoute } from "next";
import { SITE, approvedJobs, isOpen, jobPath } from "@/lib/seo";
import { careerSitemap } from "@/lib/sitemap-careers";
import { cvSitemap } from "@/lib/sitemap-cv";
import { POSTS } from "@/lib/blog-posts";
import { toolsSitemap } from "@/lib/sitemap-tools";
import { resourcesSitemap } from "@/lib/sitemap-resources";
import { portfolioSitemap } from "@/lib/sitemap-portfolio";
import { learnSitemap } from "@/lib/sitemap-learn";
import { useCasesSitemap } from "@/lib/sitemap-use-cases";
import { aiSitemap } from "@/lib/sitemap-ai";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const jobs = (await approvedJobs()).filter(isOpen);
  const newest = jobs[0] ? new Date(jobs[0].created_at) : new Date();
  return [
    { url: `${SITE}/`, lastModified: newest, changeFrequency: "daily", priority: 1 },
    { url: `${SITE}/jobs`, lastModified: newest, changeFrequency: "hourly", priority: 0.9 },
    { url: `${SITE}/post-job`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/contact`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/terms`, changeFrequency: "yearly", priority: 0.2 },
    ...cvSitemap,
    ...careerSitemap,
    { url: `${SITE}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...toolsSitemap,
    ...resourcesSitemap,
    ...learnSitemap,
    ...useCasesSitemap,
    ...aiSitemap,
    ...(await portfolioSitemap()),
    ...POSTS.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...jobs.map((j) => ({
      url: SITE + jobPath(j),
      lastModified: new Date(j.created_at),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
