import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, TERMS } from "@/lib/glossary";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import Filter, { type Item } from "./Filter";
import { ogImages } from "@/lib/og";

const title = `Marketing glossary for freshers: ${TERMS.length} terms explained`;
const description =
  "Plain-English meanings of marketing terms like CTR, ROAS, CAC, SEO, AEO, D2C and quick commerce, with formulas, worked examples and how interviewers ask about them.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/glossary" },
  openGraph: { title, description, url: "/glossary", type: "website", images: ogImages(title, "Marketing glossary") },
};

export default function GlossaryPage() {
  const sorted = [...TERMS].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
  const items: Item[] = sorted.map(({ slug, term, aka, category, short }) => ({ slug, term, aka, category, short }));
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      "@id": `${SITE}/glossary`,
      name: `${SITE_NAME} marketing glossary`,
      description,
      url: `${SITE}/glossary`,
      inLanguage: "en-IN",
      hasDefinedTerm: sorted.map((t) => ({
        "@type": "DefinedTerm",
        name: t.term,
        ...(t.aka && { alternateName: t.aka }),
        description: t.short,
        url: `${SITE}/glossary/${t.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Glossary", item: SITE + "/glossary" },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav aria-label="Breadcrumb">
        <ol className="lr-crumbs">
          <li><a href="/">Home</a></li>
          <li aria-current="page">Glossary</li>
        </ol>
      </nav>
      <h1 className="rise">Marketing glossary</h1>
      <p className="lede rise">
        {TERMS.length} marketing terms in plain English, from CTR and ROAS to D2C, UPI and quick commerce. Each one has a
        one-line answer, a worked example and how it comes up in fresher interviews.
      </p>
      <p className="row" style={{ marginTop: -10, marginBottom: 24 }}>
        <Link className="btn sm soft" href="/practice">Practise interview cases</Link>
      </p>
      <Filter items={items} categories={CATEGORIES} />
    </>
  );
}
