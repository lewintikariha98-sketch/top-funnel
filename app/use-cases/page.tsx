import type { Metadata } from "next";
import Link from "next/link";
import { AUDIENCES, PLAYBOOKS, PLAYBOOK_GROUPS, useCasePath } from "@/lib/use-cases";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import PlaybookFilter from "./Filter";
import { Crumbs, crumbLd } from "./parts";

const title = "What do you want to do? Top Funnel use cases";
const description =
  "Step-by-step plans for students, freshers, career switchers, colleges and employers in India: build a portfolio, land an internship, prepare for interviews, run real campaigns and hire freshers, all with free tools.";

export const metadata: Metadata = {
  title: { absolute: `Use cases for marketing students, freshers and employers | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/use-cases" },
  openGraph: { title, description, url: "/use-cases", type: "website", images: ogImages(title, "Use case") },
  twitter: { card: "summary_large_image", title, description, images: ogImages(title, "Use case").map((i) => i.url) },
};

export default function UseCasesIndex() {
  const all = [...AUDIENCES, ...PLAYBOOKS];
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Top Funnel use cases",
      url: `${SITE}/use-cases`,
      numberOfItems: all.length,
      itemListElement: all.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.title, url: SITE + useCasePath(x.slug) })),
    },
    crumbLd(),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs />
      <p className="uc-eyebrow rise">Use cases</p>
      <h1 className="rise">What do you want to do?</h1>
      <p className="lede rise">
        Top Funnel is a free home for marketing students and freshers in India. Pick who you are for a plan made for you, or jump straight to a
        playbook for the job in front of you. Every step links to a free page on the site.
      </p>
      <div className="row rise">
        <a href="#uc-who" className="btn">Find my plan</a>
        <a href="#uc-playbooks" className="btn soft">Browse playbooks</a>
      </div>

      <section className="uc-sec" aria-labelledby="uc-who">
        <h2 id="uc-who">Pick who you are</h2>
        <p className="muted">{AUDIENCES.length} plans, each with the problems we hear most, a numbered plan and the tools to use.</p>
        <ul className="uc-cards uc-aud">
          {AUDIENCES.map((a) => (
            <li key={a.slug}>
              <Link className="uc-card" href={useCasePath(a.slug)}>
                <b>{a.name}</b>
                <span>{a.who}</span>
                <em>See the plan</em>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="uc-sec" aria-labelledby="uc-playbooks">
        <h2 id="uc-playbooks">Playbooks by goal</h2>
        <p className="muted">Concrete jobs to be done, with the time needed, what you end with and the mistakes to avoid.</p>
        <PlaybookFilter
          groups={PLAYBOOK_GROUPS}
          items={PLAYBOOKS.map(({ slug, group, title, short, time }) => ({ slug, group, title, short, time }))}
        />
      </section>

      <section className="uc-sec card uc-cta" aria-labelledby="uc-start">
        <h2 id="uc-start">Not sure where to start?</h2>
        <p>Take the free skill check on the homepage. It takes a few minutes and points you to the marketing roles that suit you.</p>
        <div className="row">
          <a href="/#learn" className="btn">Take the skill check</a>
          <Link href="/jobs" className="btn soft">Browse jobs and internships</Link>
        </div>
      </section>
    </>
  );
}
