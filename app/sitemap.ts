import type { MetadataRoute } from "next";
import { SITE, approvedJobs, isOpen, jobPath } from "@/lib/seo";
import { careerSitemap } from "@/lib/sitemap-careers";
import { cvSitemap } from "@/lib/sitemap-cv";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const jobs = (await approvedJobs()).filter(isOpen);
  const newest = jobs[0] ? new Date(jobs[0].created_at) : new Date();
  return [
    { url: `${SITE}/`, lastModified: newest, changeFrequency: "daily", priority: 1 },
    { url: `${SITE}/jobs`, lastModified: newest, changeFrequency: "hourly", priority: 0.9 },
    { url: `${SITE}/post-job`, changeFrequency: "monthly", priority: 0.6 },
    ...cvSitemap,
    ...careerSitemap,
    ...jobs.map((j) => ({
      url: SITE + jobPath(j),
      lastModified: new Date(j.created_at),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
