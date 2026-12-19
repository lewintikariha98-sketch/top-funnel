import type { Metadata } from "next";
import Link from "next/link";
import { CASES, LEVELS, ROLES } from "@/lib/practice";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import CaseFilter, { type CaseItem } from "./CaseFilter";
import { ogImages } from "@/lib/og";

const title = "Marketing interview case practice for freshers";
const description = `${CASES.length} realistic marketing case briefs and take-home assignments for freshers, with a timer, hints, a framework, what interviewers look for and a sample answer outline.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/practice" },
  openGraph: { title, description, url: "/practice", type: "website", images: ogImages(title, "Practice cases") },
};

export default function PracticePage() {
  const items: CaseItem[] = CASES.map((c) => ({
    slug: c.slug,
    title: c.title,
    role: c.role,
    difficulty: c.difficulty,
    time: c.time,
    summary: c.brief[0],
  }));
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Practice", item: SITE + "/practice" },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav aria-label="Breadcrumb">
        <ol className="lr-crumbs">
          <li><a href="/">Home</a></li>
          <li aria-current="page">Practice</li>
        </ol>
      </nav>
      <h1 className="rise">Marketing case practice</h1>
      <p className="lede rise">
        The kind of briefs freshers get in marketing interviews and take-home assignments. Pick one, start the timer, write
        your answer, then compare it with a sample outline. Your notes stay in this browser.
      </p>
      <div className="note" style={{ marginBottom: 24 }}>
        All brands and numbers here are made up for practice. Stuck on a term? Check the{" "}
        <Link href="/glossary">marketing glossary</Link>.
      </div>
      <CaseFilter items={items} roles={ROLES} levels={LEVELS} />
    </>
  );
}
