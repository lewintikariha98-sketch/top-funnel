import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CV_PAGES, CV_STYLES, CV_TIPS, cvPage, cvPath } from "@/lib/cv-data";
import { SITE, ldJson } from "@/lib/seo";
import { Sheet } from "../Sheet";
import "../cv.css";

type Props = { params: Promise<{ role: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CV_PAGES.map((p) => ({ role: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = cvPage((await params).role);
  if (!p) return {};
  const url = cvPath(p.slug);
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, url, type: "article", images: [{ url: "/og", width: 1200, height: 630 }] },
  };
}

export default async function CvRolePage({ params }: Props) {
  const p = cvPage((await params).role);
  if (!p) notFound();
  const { r } = p;
  const url = SITE + cvPath(p.slug);
  const lower = p.label.toLowerCase().replace(/^seo|^crm/, (m) => m.toUpperCase());
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Top Funnel", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "CV templates", item: SITE + "/cv-templates" },
      { "@type": "ListItem", position: 3, name: `${p.label} CV`, item: url },
    ],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const related = p.related.map((s) => cvPage(s)).filter((x) => x !== undefined);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faq) }} />
      <nav className="muted cvt-crumbs" aria-label="Breadcrumb">
        <a href="/">Home</a> / <Link href="/cv-templates">CV templates</Link> / {p.label}
      </nav>
      <h1 className="rise">{p.label} resume template for freshers</h1>
      <p className="lede rise">{p.intro}</p>
      <div className="row rise">
        <a className="btn" href="/#cv">Edit and download this CV free</a>
        <Link className="btn soft" href="/cv-templates">All 10 roles</Link>
      </div>

      <section className="cvt-sec" aria-labelledby="sample">
        <h2 id="sample">Fresher sample: {r.name}</h2>
        <p className="lede">
          One page, built for someone with one internship and a couple of projects. Swap in your own details on the
          homepage builder and save it as a PDF.
        </p>
        <Sheet r={r} style="classic" big label={`${p.label} fresher CV sample in the Classic style`} />
      </section>

      <section className="cvt-sec" aria-labelledby="styles">
        <h2 id="styles">Five styles for a {lower} CV</h2>
        <ul className="cvt-styles">
          {CV_STYLES.map((s) => (
            <li key={s.id}>
              <Sheet r={r} style={s.id} label={`${p.label} fresher CV in the ${s.name} style`} />
              <b>{s.name}</b>
              <p>{s.fit}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="cvt-sec">
        <article className="card cvt-guide">
          <h2>What to put on a {lower} CV as a fresher</h2>
          <ul>
            {p.include.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>

          <h2>Keywords recruiters and ATS look for</h2>
          <p>
            Indian job portals and applicant tracking systems match your CV against the words in the job post. Use the
            ones below where they are true for you, in your skills block and inside your bullets.
          </p>
          <div className="cvt-tags">
            {p.keywords.map((k) => (
              <span className="tag" key={k}>{k}</span>
            ))}
          </div>

          <h2>A summary line you can adapt</h2>
          <p className="cvt-quote">{p.summary}</p>

          <h2>How to write your bullets</h2>
          <p>{p.bulletTip}</p>
          <p>
            Starter project if your CV feels thin: <b>{r.starterProject}</b>
          </p>

          <h2>Common mistakes</h2>
          <ul>
            {p.mistakes.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="cvt-sec" aria-labelledby="rules">
        <h2 id="rules">Five rules for any fresher CV</h2>
        <ol className="cvt-tips">
          {CV_TIPS.map(([h, t]) => (
            <li key={h}>
              <div>
                <b>{h}</b>
                <span>{t}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="cvt-sec cvt-faq" aria-labelledby="faq">
        <h2 id="faq">Questions about the {lower} CV</h2>
        <div className="card">
          {p.faq.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cvt-sec" aria-labelledby="related">
        <h2 id="related">Related CV templates</h2>
        <ul className="cvt-links">
          {related.map((x) => (
            <li key={x.slug}>
              <Link href={cvPath(x.slug)}>
                <span>
                  {x.label} CV
                  <small>{x.r.entry}</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/cv-templates">
              <span>
                All marketing CV templates
                <small>10 roles, 5 styles each</small>
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="cvt-cta">
        <h2>Make your {lower} CV now</h2>
        <p className="lede">Free, no sign-up. Pick a style, fill in your details and save it as a PDF.</p>
        <a className="btn" href="/#cv">Edit and download this CV free</a>
      </section>
    </>
  );
}
