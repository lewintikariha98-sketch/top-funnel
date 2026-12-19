import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import { AI_KICKER, crumbsLd, faqLd } from "@/lib/ai";
import { PLAYBOOKS, playbookBySlug, playbookPath } from "@/lib/ai-automations";
import { termBySlug, termPath } from "@/lib/glossary";
import { Crumbs } from "../../Crumbs";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PLAYBOOKS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = playbookBySlug((await params).slug);
  if (!p) return {};
  const url = playbookPath(p.slug);
  const title = `${p.title}: a no-code playbook`;
  const description = `${p.short} Goal, tool options, steps, what can go wrong and how to show it in your marketing portfolio.`;
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: ogImages(p.title, AI_KICKER) },
  };
}

export default async function PlaybookPage({ params }: Props) {
  const p = playbookBySlug((await params).slug);
  if (!p) notFound();
  const trail = [
    { name: "AI and automation", path: "/ai" },
    { name: "Automation playbooks", path: "/ai/automations" },
    { name: p.title, path: playbookPath(p.slug) },
  ];
  const ld = [
    crumbsLd(trail),
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: p.title,
      description: p.goal,
      url: SITE + playbookPath(p.slug),
      tool: p.tools.map((t) => ({ "@type": "HowToTool", name: t.name })),
      step: p.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
    },
    faqLd(p.faq),
  ];
  const terms = p.terms.map(termBySlug).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const i = PLAYBOOKS.findIndex((x) => x.slug === p.slug);
  const next = [1, 2, 3].map((k) => PLAYBOOKS[(i + k) % PLAYBOOKS.length]);
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs trail={trail} />
      <p className="ai-kicker rise">Automation playbook</p>
      <h1 className="rise">{p.title}</h1>
      <p className="lede rise">{p.goal}</p>
      <dl className="ai-facts">
        <div><dt>Difficulty</dt><dd><span className={`ai-diff ${p.difficulty}`}>{p.difficulty}</span></dd></div>
        <div><dt>Time needed</dt><dd>{p.time}</dd></div>
        <div><dt>Code needed</dt><dd>None required</dd></div>
      </dl>

      <section className="ai-sec" aria-labelledby="tools">
        <h2 id="tools">Tool options</h2>
        <p className="muted">Any one option is enough. Check each tool&apos;s current plan and limits before you start.</p>
        <ul className="ai-tools">
          {p.tools.map((t) => (
            <li key={t.name}><b>{t.name}</b><span>{t.note}</span></li>
          ))}
        </ul>
      </section>

      <section className="ai-sec" aria-labelledby="before">
        <h2 id="before">Before you start</h2>
        <ul className="ai-list">
          {p.before.map((b) => <li key={b}>{b}</li>)}
        </ul>
      </section>

      <section className="ai-sec" aria-labelledby="steps">
        <h2 id="steps">Steps</h2>
        <p className="muted">Described in general terms, because tool menus change. Your tool&apos;s help pages will show where each option lives today.</p>
        <ol className="ai-steps">
          {p.steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </section>

      <section className="ai-sec" aria-labelledby="wrong">
        <h2 id="wrong">What can go wrong</h2>
        <ul className="ai-warn">
          {p.wrong.map((w) => <li key={w}>{w}</li>)}
        </ul>
      </section>

      <section className="ai-sec" aria-labelledby="portfolio">
        <h2 id="portfolio">How to show it in your portfolio</h2>
        <ul className="ai-list">
          {p.portfolio.map((w) => <li key={w}>{w}</li>)}
        </ul>
        <div className="row" style={{ marginTop: 16 }}>
          <Link className="btn sm" href="/portfolio">Add it to your Top Funnel portfolio</Link>
          <Link className="btn soft sm" href="/ai/prompts/portfolio-case-study">Prompt: write it up</Link>
        </div>
      </section>

      {terms.length || p.links?.length ? (
        <section className="ai-sec" aria-labelledby="learn">
          <h2 id="learn">Learn the terms and tools</h2>
          <ul className="ai-links">
            {terms.map((t) => <li key={t.slug}><Link href={termPath(t.slug)}>{t.term}</Link></li>)}
            {p.links?.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
          </ul>
        </section>
      ) : null}

      <section className="ai-sec" aria-labelledby="faq">
        <h2 id="faq">Questions people ask</h2>
        <div className="ai-qa">
          {p.faq.map((f) => (
            <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>
          ))}
        </div>
      </section>

      <section className="ai-sec" aria-labelledby="more">
        <h2 id="more">More playbooks</h2>
        <ul className="ai-cards">
          {next.map((x) => (
            <li key={x.slug}>
              <Link className="ai-card" href={playbookPath(x.slug)}>
                <b>{x.title}</b>
                <span>{x.short}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 16 }}><Link href="/ai/automations">See all {PLAYBOOKS.length} playbooks</Link></p>
      </section>
    </article>
  );
}
