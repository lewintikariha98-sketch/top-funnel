import { toolBySlug, toolPath } from "@/lib/tools";
import { termBySlug, termPath } from "@/lib/glossary";
import { caseBySlug } from "@/lib/practice";
import { categoryBySlug } from "@/lib/resources";
import { postBySlug } from "@/lib/blog-posts";
import { roleBySlug } from "@/lib/career-data";
import { cvPage, cvPath } from "@/lib/cv-data";
import { audienceBySlug, playbookBySlug, type UcLink, type UcPicks } from "@/lib/use-cases";

/** True when an internal href points at a page that exists right now. Fixed pages always pass. */
export function linkOk(href: string): boolean {
  const [, section, slug] = href.split("#")[0].split("/");
  if (!slug) return true;
  switch (section) {
    case "tools":
      return !!toolBySlug(slug);
    case "glossary":
      return !!termBySlug(slug);
    case "practice":
      return !!caseBySlug(slug);
    case "resources":
      return !!categoryBySlug(slug);
    case "blog":
      return !!postBySlug(slug);
    case "careers":
      return !!roleBySlug(slug);
    case "cv-templates":
      return !!cvPage(slug);
    case "use-cases":
      return !!(audienceBySlug(slug) || playbookBySlug(slug));
    default:
      return true;
  }
}

export const okLinks = (links?: UcLink[]) => (links ?? []).filter((l) => linkOk(l.href));

export type PickItem = { label: string; href: string; note: string };
export type PickGroup = { key: string; heading: string; more: UcLink; items: PickItem[] };

const keep = <T,>(x: T | null | undefined): x is T => x != null;

/** Turns slugs into cards using the live data. Missing slugs drop out quietly. */
export function resolvePicks(p: UcPicks): PickGroup[] {
  const groups: PickGroup[] = [
    {
      key: "tools",
      heading: "Free tools",
      more: { label: "All tools", href: "/tools" },
      items: (p.tools ?? []).map(toolBySlug).filter(keep).map((t) => ({ label: t.name, href: toolPath(t.slug), note: t.short })),
    },
    {
      key: "practice",
      heading: "Practice cases",
      more: { label: "All cases", href: "/practice" },
      items: (p.practice ?? []).map(caseBySlug).filter(keep).map((c) => ({ label: c.title, href: `/practice/${c.slug}`, note: `${c.role} · ${c.difficulty} · ${c.time}` })),
    },
    {
      key: "careers",
      heading: "Career guides",
      more: { label: "All career guides", href: "/careers" },
      items: (p.careers ?? []).map(roleBySlug).filter(keep).map((r) => ({ label: r.name, href: `/careers/${r.slug}`, note: "Skills, a free roadmap and first-job tips" })),
    },
    {
      key: "cv",
      heading: "CV templates",
      more: { label: "All CV templates", href: "/cv-templates" },
      items: (p.cv ?? []).map(cvPage).filter(keep).map((c) => ({ label: c.label, href: cvPath(c.slug), note: "Fresher CV template and keywords" })),
    },
    {
      key: "glossary",
      heading: "Terms to know",
      more: { label: "Full glossary", href: "/glossary" },
      items: (p.glossary ?? []).map(termBySlug).filter(keep).map((t) => ({ label: t.term, href: termPath(t.slug), note: t.short })),
    },
    {
      key: "blog",
      heading: "Guides to read",
      more: { label: "All guides", href: "/blog" },
      items: (p.blog ?? []).map(postBySlug).filter(keep).map((b) => ({ label: b.title, href: `/blog/${b.slug}`, note: b.description })),
    },
    {
      key: "resources",
      heading: "Free resources",
      more: { label: "All resources", href: "/resources" },
      items: (p.resources ?? []).map(categoryBySlug).filter(keep).map((c) => ({ label: c.name, href: `/resources/${c.slug}`, note: c.short })),
    },
  ];
  return groups.filter((g) => g.items.length);
}
