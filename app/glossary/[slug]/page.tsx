import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TERMS, TOOL_NAMES, termBySlug } from "@/lib/glossary";
import { CASES } from "@/lib/practice";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TERMS.map((t) => ({ slug: t.slug }));

/** Drops "formula" from the title when the full version would run past 60 characters. */
const pageTitle = (term: string) => {
  const full = `What is ${term}? Meaning, formula and example`;
  return full.length <= 60 ? full : `What is ${term}? Meaning and example`;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = termBySlug((await params).slug);
  if (!t) return {};
  const title = t.formula ? pageTitle(t.term) : `What is ${t.term}? Meaning and example`;
  const url = `/glossary/${t.slug}`;
  return {
    title: { absolute: title },
    description: t.short,
    alternates: { canonical: url },
    openGraph: { title, description: t.short, url, type: "article", images: ogImages(title, "Marketing glossary") },
  };
}

export default async function TermPage({ params }: Props) {
  const t = termBySlug((await params).slug);
  if (!t) notFound();
  const url = `${SITE}/glossary/${t.slug}`;
  const related = t.related.map(termBySlug).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const cases = CASES.filter((c) => c.terms.includes(t.slug)).slice(0, 3);
  const [plain, example, interview] = t.body;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      "@id": url,
      name: t.term,
      ...(t.aka && { alternateName: t.aka }),
      description: t.short,
      url,
      inLanguage: "en-IN",
      inDefinedTermSet: { "@type": "DefinedTermSet", "@id": `${SITE}/glossary`, name: `${SITE_NAME} marketing glossary`, url: `${SITE}/glossary` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Glossary", item: SITE + "/glossary" },
        { "@type": "ListItem", position: 3, name: t.term, item: url },
      ],
    },
  ];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav aria-label="Breadcrumb">
        <ol className="lr-crumbs">
          <li><a href="/">Home</a></li>
          <li><Link href="/glossary">Glossary</Link></li>
          <li aria-current="page">{t.term}</li>
        </ol>
      </nav>
      <p className="row" style={{ margin: "0 0 10px" }}>
        <span className="tag">{t.category}</span>
      </p>
      <h1 className="rise">What is {t.term}?</h1>
      {t.aka && <p className="muted rise" style={{ marginTop: -4 }}>Also called: {t.aka}</p>}

      <section aria-label="Short answer" className="lr-answer rise">
        <p><strong>{t.term}:</strong> {t.short}</p>
      </section>

      {t.formula && (
        <section className="lr-sec" aria-labelledby="formula">
          <h2 id="formula">Formula</h2>
          <p className="lr-formula">{t.formula}</p>
        </section>
      )}

      <section className="lr-sec" aria-labelledby="meaning">
        <h2 id="meaning">{t.term} explained simply</h2>
        <p>{plain}</p>
      </section>

      {example && (
        <section className="lr-sec" aria-labelledby="example">
          <h2 id="example">Example</h2>
          <div className="lr-box">
            <p style={{ margin: 0 }}>{example}</p>
          </div>
          <p className="muted" style={{ marginTop: 8 }}>Numbers here are made up to show the idea, not real benchmarks.</p>
        </section>
      )}

      {interview && (
        <section className="lr-sec" aria-labelledby="interview">
          <h2 id="interview">How it comes up in interviews</h2>
          <p>{interview}</p>
          {t.body.slice(3).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
        </section>
      )}

      {t.tools && t.tools.length > 0 && (
        <section className="lr-sec" aria-labelledby="tools">
          <h2 id="tools">Try it with a free tool</h2>
          <div className="row">
            {t.tools.map((s, i) => (
              <Link key={s} className={i === 0 ? "btn" : "btn soft"} href={`/tools/${s}`}>{TOOL_NAMES[s]}</Link>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="lr-sec" aria-labelledby="related">
          <h2 id="related">Related terms</h2>
          <ul className="lr-terms">
            {related.map((r) => (
              <li key={r.slug} className="lr-term">
                <Link href={`/glossary/${r.slug}`}>{r.term}</Link>
                <p>{r.short}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {cases.length > 0 && (
        <section className="lr-sec" aria-labelledby="practise">
          <h2 id="practise">Practise using {t.term}</h2>
          <ul className="lr-list">
            {cases.map((c) => (
              <li key={c.slug}><Link href={`/practice/${c.slug}`}>{c.title}</Link> <span className="muted">({c.role}, {c.time})</span></li>
            ))}
          </ul>
        </section>
      )}

      <section className="lr-sec" aria-labelledby="next">
        <h2 id="next">Keep learning</h2>
        <div className="row">
          <Link className="btn soft" href="/glossary">All glossary terms</Link>
          <Link className="btn soft" href="/practice">Interview practice cases</Link>
        </div>
      </section>
    </article>
  );
}
