import { toolBySlug } from "./tools";
import { termBySlug } from "./glossary";
import { caseBySlug } from "./practice";
import { categoryBySlug } from "./resources";
import { postBySlug } from "./blog-posts";
import { roleBySlug, withArticle } from "./career-data";
import { cvPage } from "./cv-data";

const FIXED: Record<string, string> = {
  "/": "Top Funnel home",
  "/jobs": "Live marketing jobs",
  "/cv-templates": "Free CV templates",
  "/careers": "Marketing career guides",
  "/portfolio": "Build your marketing portfolio",
  "/talent": "Students open to work",
  "/tools": "Free marketing tools",
  "/resources": "Marketing resource library",
  "/glossary": "Marketing glossary",
  "/practice": "Interview practice cases",
  "/blog": "Top Funnel blog",
  "/use-cases": "Plans for your situation",
  "/ai": "AI and automation for marketers",
  "/ai/prompts": "Marketing prompt library",
  "/post-job": "Post a job for free",
};

/** A readable name for an internal link, taken from the page's own data. Falls back to a tidied path. */
export function linkName(path: string): string {
  const clean = path.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  if (FIXED[clean]) return FIXED[clean];
  const [, section, slug] = clean.split("/");
  const name =
    section === "tools" ? toolBySlug(slug)?.name :
    section === "glossary" ? (termBySlug(slug) ? `What is ${termBySlug(slug)!.term}?` : undefined) :
    section === "practice" ? caseBySlug(slug)?.title :
    section === "resources" ? categoryBySlug(slug)?.name :
    section === "blog" ? postBySlug(slug)?.title :
    section === "careers" ? (roleBySlug(slug) ? `How to become ${withArticle(roleBySlug(slug)!.name)}` : undefined) :
    section === "cv-templates" ? (cvPage(slug) ? `${cvPage(slug)!.label} CV template` : undefined) :
    undefined;
  if (name) return name;
  const tail = (slug || section || "").replace(/-/g, " ");
  return tail.replace(/\bseo\b/gi, "SEO").replace(/\bcrm\b/gi, "CRM").replace(/^./, (c) => c.toUpperCase());
}
