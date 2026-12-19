import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { termBySlug } from "@/lib/glossary";
import { CASES, caseBySlug } from "@/lib/practice";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import PracticeMode from "./PracticeMode";
import { ogImages } from "@/lib/og";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => CASES.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = caseBySlug((await params).slug);
  if (!c) return {};
  const long = `${c.title}: marketing case practice`;
  const title = long.length <= 60 ? long : c.title;
  const description = `${c.difficulty} ${c.role.toLowerCase()} marketing case for freshers (${c.time}). ${c.brief[0]}`.slice(0, 160);
  const url = `/practice/${c.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: ogImages(title, "Practice case") },
  };
}

export default async function CasePage({ params }: Props) {
  const c = caseBySlug((await params).slug);
  if (!c) notFound();
  const url = `${SITE}/practice/${c.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Practice", item: SITE + "/practice" },
      { "@type": "ListItem", position: 3, name: c.title, item: url },
    ],
  };
  const terms = c.terms.map(termBySlug).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const more = CASES.filter((x) => x.slug !== c.slug && (x.role === c.role || x.difficulty === c.difficulty)).slice(0, 3);

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav aria-label="Breadcrumb">
        <ol className="lr-crumbs">
          <li><a href="/">Home</a></li>
          <li><Link href="/practice">Practice</Link></li>
          <li aria-current="page">{c.title}</li>
        </ol>
      </nav>
      <div className="lr-meta rise" style={{ marginBottom: 10 }}>
        <span className="tag">{c.role}</span>
        <span className={`tag lr-lvl-${c.difficulty}`}>{c.difficulty}</span>
        <span className="tag">{c.time}</span>
      </div>
      <h1 className="rise">{c.title}</h1>

      <section className="lr-sec" aria-labelledby="brief" style={{ marginTop: 24 }}>
        <h2 id="brief">The brief</h2>
        {c.brief.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
        <p className="muted">The brand and numbers are made up for practice.</p>
      </section>

      <section className="lr-sec" aria-labelledby="task">
        <h2 id="task">Your task</h2>
        <ol className="lr-steps">{c.task.map((t) => <li key={t}>{t}</li>)}</ol>
      </section>

      <section className="lr-sec" aria-labelledby="framework">
        <h2 id="framework">A way to structure your answer</h2>
        <div className="lr-box">
          <ol className="lr-steps">{c.framework.map((t) => <li key={t}>{t}</li>)}</ol>
        </div>
      </section>

      <PracticeMode slug={c.slug} minutes={c.minutes} hints={c.hints} lookFor={c.lookFor} outline={c.outline} />

      <section className="lr-sec" aria-labelledby="mistakes">
        <h2 id="mistakes">Common mistakes</h2>
        <ul className="lr-list">{c.mistakes.map((m) => <li key={m}>{m}</li>)}</ul>
      </section>

      {terms.length > 0 && (
        <section className="lr-sec" aria-labelledby="terms">
          <h2 id="terms">Terms to know for this case</h2>
          <div className="row">
            {terms.map((t) => <Link key={t.slug} className="btn soft sm" href={`/glossary/${t.slug}`}>{t.term}</Link>)}
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="lr-sec" aria-labelledby="more">
          <h2 id="more">Try another case</h2>
          <ul className="lr-list">
            {more.map((m) => (
              <li key={m.slug}><Link href={`/practice/${m.slug}`}>{m.title}</Link> <span className="muted">({m.role}, {m.difficulty})</span></li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
