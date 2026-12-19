import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AUDIENCES, PLAYBOOKS, audienceBySlug, playbookBySlug, useCasePath, type Audience, type Playbook } from "@/lib/use-cases";
import { ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import { Crumbs, Faqs, Picks, PlaybookCards, Steps, UcA, crumbLd, faqLd } from "../parts";
import { linkOk } from "../resolve";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...AUDIENCES, ...PLAYBOOKS].map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const x = audienceBySlug(slug) ?? playbookBySlug(slug);
  if (!x) return {};
  const title = x.title;
  const description = x.description;
  const url = useCasePath(x.slug);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: ogImages(title, "Use case") },
    twitter: { card: "summary_large_image", title, description, images: ogImages(title, "Use case").map((i) => i.url) },
  };
}

export default async function UseCasePage({ params }: Props) {
  const slug = (await params).slug;
  const a = audienceBySlug(slug);
  if (a) return <AudiencePage a={a} />;
  const p = playbookBySlug(slug);
  if (p) return <PlaybookPage p={p} />;
  notFound();
}

const pickPlaybooks = (slugs: string[]) => slugs.map(playbookBySlug).filter((x): x is Playbook => !!x);

function AudiencePage({ a }: { a: Audience }) {
  const ld = [crumbLd(a.name, a.slug), faqLd(a.faqs)];
  const playbooks = pickPlaybooks(a.playbooks);
  const ctaLinks = [a.cta.primary, a.cta.secondary].filter((l): l is NonNullable<typeof l> => !!l && linkOk(l.href));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs here={a.name} />
      <p className="uc-eyebrow rise">For {a.name.toLowerCase()} · {a.who}</p>
      <h1 className="rise">{a.title}</h1>
      <p className="lede rise">{a.hero}</p>
      <div className="row rise">
        <a href="#uc-plan" className="btn">See your plan</a>
        {ctaLinks[0] && <UcA href={ctaLinks[0].href} className="btn soft">{ctaLinks[0].label}</UcA>}
      </div>

      <section className="uc-sec" aria-labelledby="uc-you">
        <h2 id="uc-you">Sounds like you?</h2>
        <ul className="uc-problems">
          {a.problems.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="muted">If any of these feel familiar, the plan below walks you through what to do, using free pages on Top Funnel.</p>
      </section>

      <section className="uc-sec" id="uc-plan">
        <h2 id="uc-plan-h">Your plan, step by step</h2>
        <Steps steps={a.plan} id="uc-plan-h" />
      </section>

      {playbooks.length > 0 && (
        <section className="uc-sec" aria-labelledby="uc-pb">
          <h2 id="uc-pb">Playbooks for you</h2>
          <p className="muted">Detailed, step-by-step guides for the jobs you are most likely to do next.</p>
          <PlaybookCards items={playbooks} />
        </section>
      )}

      <Picks picks={a.picks} title="Recommended for you" />
      <Faqs faqs={a.faqs} />

      <section className="uc-sec card uc-cta" aria-labelledby="uc-cta">
        <h2 id="uc-cta">{a.cta.title}</h2>
        <p>{a.cta.body}</p>
        <div className="row">
          {ctaLinks.map((l, i) => (
            <UcA key={l.href} href={l.href} className={i === 0 ? "btn" : "btn soft"}>{l.label}</UcA>
          ))}
        </div>
      </section>

      <p className="uc-back"><Link href="/use-cases">← All use cases</Link></p>
    </>
  );
}

function PlaybookPage({ p }: { p: Playbook }) {
  const ld = [crumbLd(p.title, p.slug), faqLd(p.faqs)];
  const related = pickPlaybooks(p.related);
  const audiences = AUDIENCES.filter((a) => a.playbooks.includes(p.slug));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs here={p.title} />
      <p className="uc-eyebrow rise">Playbook · {p.group}</p>
      <h1 className="rise">{p.title}</h1>
      <p className="lede rise">{p.description}</p>

      <dl className="uc-facts rise">
        <div>
          <dt>Who it is for</dt>
          <dd>{p.who}</dd>
        </div>
        <div>
          <dt>Time needed</dt>
          <dd>{p.time}</dd>
        </div>
        <div>
          <dt>What you will end with</dt>
          <dd>{p.outcome}</dd>
        </div>
      </dl>

      <section className="uc-sec">
        <h2 id="uc-steps">Steps</h2>
        <Steps steps={p.steps} id="uc-steps" />
      </section>

      <section className="uc-sec" aria-labelledby="uc-mistakes">
        <h2 id="uc-mistakes">Common mistakes to avoid</h2>
        <ul className="uc-mistakes">
          {p.mistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>

      <Picks picks={p.picks} title="Tools and pages you will use" />
      <Faqs faqs={p.faqs} />

      {audiences.length > 0 && (
        <section className="uc-sec" aria-labelledby="uc-aud">
          <h2 id="uc-aud">Part of these plans</h2>
          <ul className="uc-chips">
            {audiences.map((a) => (
              <li key={a.slug}>
                <Link href={useCasePath(a.slug)}>{a.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="uc-sec" aria-labelledby="uc-rel">
          <h2 id="uc-rel">Related playbooks</h2>
          <PlaybookCards items={related} />
        </section>
      )}

      <section className="uc-sec card uc-cta" aria-labelledby="uc-cta">
        <h2 id="uc-cta">Want a second opinion on your plan?</h2>
        <p>Everything here is free. If you are stuck, you can book a call from the homepage, or keep going with the next playbook.</p>
        <div className="row">
          <a href="/" className="btn">Book a call from the homepage</a>
          <Link href="/use-cases" className="btn soft">All use cases</Link>
        </div>
      </section>
    </>
  );
}
