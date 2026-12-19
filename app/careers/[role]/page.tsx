import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MUSTS, ROLES, STAGES, TIER, roleBySlug, withArticle, ytHindiURL, ytURL } from "@/lib/career-data";
import { GUIDES } from "@/lib/career-guides";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { easeClass } from "../ease";
import { ogImages } from "@/lib/og";

type Props = { params: Promise<{ role: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ROLES.map((r) => ({ role: r.slug }));
}

const TIER_COLOR = ["", "var(--cob)", "#ff6f9f", "#ffcf3d"];

const pageTitle = (name: string) => `How to become ${withArticle(name)} in India: skills, roadmap and first job`;
const pageDesc = (name: string) =>
  `What ${withArticle(name)} does, the six skills, a free 16-week roadmap in English and Hindi, and first-job tips for freshers in India.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = roleBySlug((await params).role);
  if (!r) return {};
  const title = pageTitle(r.name);
  const description = pageDesc(r.name);
  const url = `/careers/${r.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: ogImages(title, "Career guide") },
  };
}

export default async function RolePage({ params }: Props) {
  const r = roleBySlug((await params).role);
  if (!r) notFound();
  const g = GUIDES[r.id];
  const url = `${SITE}/careers/${r.slug}`;
  const related = g.related.map((id) => ROLES.find((x) => x.id === id)!).filter(Boolean);
  const aName = withArticle(r.name);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Careers", item: SITE + "/careers" },
        { "@type": "ListItem", position: 3, name: r.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav aria-label="Breadcrumb">
        <ol className="cg-crumbs">
          <li><a href="/">Home</a></li>
          <li><Link href="/careers">Careers</Link></li>
          <li aria-current="page">{r.name}</li>
        </ol>
      </nav>

      <h1 className="rise">How to become {aName} in India</h1>
      <p className="lede rise">{g.intro}</p>
      <div className="row rise" style={{ gap: 8, marginBottom: 20 }}>
        <span className={`tag cg-ease ${easeClass(r.ease)}`}>{r.ease}</span>
        <span className="tag">6 skills</span>
        <span className="tag">16-week free roadmap</span>
      </div>
      <div className="row rise">
        <a className="btn" href="/#learn">Check your {r.name} skills</a>
        <a className="btn soft" href="/#cv">{r.name} CV templates</a>
      </div>

      <section className="cg-sec" aria-labelledby="day">
        <h2 id="day">What {aName} does day to day</h2>
        <ul className="cg-list">
          {g.day.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>

      <section className="cg-sec" aria-labelledby="ease">
        <h2 id="ease">How easy is it to break in?</h2>
        <p>
          <strong>{r.ease}.</strong> {g.breakIn}
        </p>
        <p>
          <strong>Who hires freshers:</strong> {g.whoHires}
        </p>
      </section>

      <section className="cg-sec" aria-labelledby="skills">
        <h2 id="skills">The six {r.name} skills</h2>
        <p>
          Core skills are what interviews test. Useful skills set you apart. Bonus skills matter more as you grow.
        </p>
        <ul className="cg-skills">
          {r.skills.map((s) => (
            <li className="cg-skill" key={s.name} style={{ "--c": TIER_COLOR[s.tier] } as React.CSSProperties}>
              <b>{s.name}</b>
              <span className="muted">{s.desc}</span>
              <span className="tag">{TIER[s.tier]}</span>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 16 }}>
          <strong>Tools to learn:</strong> {r.tools.join(", ")}.
        </p>
        <p className="muted">Every marketing role also expects: {MUSTS.join(", ")}.</p>
      </section>

      <section className="cg-sec" aria-labelledby="roadmap">
        <h2 id="roadmap">Free 16-week {r.name} roadmap</h2>
        <p>
          Nine free YouTube lessons in three stages. Each step links to a YouTube search in English and in Hindi, so you
          can pick the teacher and language that suit you.
        </p>
        {STAGES.map((st, si) => (
          <div className="cg-stage" key={st.name} style={{ "--c": st.color } as React.CSSProperties}>
            <h3>
              {st.name}
              <span>{st.weeks}</span>
            </h3>
            <ol>
              {r.road
                .filter((s) => s.stage === si)
                .map((s) => (
                  <li key={s.title}>
                    <b>{s.title}</b>
                    <span className="cg-why">{s.why}</span>
                    <span className="cg-yt">
                      <a href={ytURL(s.query)} target="_blank" rel="noopener">
                        Watch in English
                      </a>
                      <a href={ytHindiURL(s.query)} target="_blank" rel="noopener" lang="hi">
                        हिंदी में देखें
                      </a>
                    </span>
                  </li>
                ))}
            </ol>
          </div>
        ))}
        <p style={{ marginTop: 16 }}>
          Want to tick off steps as you go? <a href="/#learn">Open the interactive roadmap</a>.
        </p>
      </section>

      <section className="cg-sec" aria-labelledby="first-job">
        <h2 id="first-job">How to get your first {r.name} job</h2>
        {g.firstJob.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </section>

      <section className="cg-sec" aria-labelledby="portfolio">
        <h2 id="portfolio">Portfolio ideas</h2>
        <p>
          <strong>Weekend starter project:</strong> {r.project}
        </p>
        <ul className="cg-list">
          {g.portfolio.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="cg-sec" aria-labelledby="interview">
        <h2 id="interview">{r.name} interview questions for freshers</h2>
        <dl className="cg-qa">
          {g.interview.map((x) => (
            <div key={x.q}>
              <dt>{x.q}</dt>
              <dd>{x.tip}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="card cg-cta">
        <h2>Start today</h2>
        <p>Rate yourself on the six skills, make a fresher CV, then apply.</p>
        <div className="row">
          <a className="btn" href="/#learn">Take the skill check</a>
          <a className="btn soft" href="/#cv">Get a CV template</a>
          <Link className="btn soft" href="/jobs">See open roles</Link>
        </div>
      </section>

      <section className="cg-sec" aria-labelledby="faq">
        <h2 id="faq">FAQ</h2>
        <div className="cg-qa">
          {g.faq.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cg-sec" aria-labelledby="related">
        <h2 id="related">Related marketing careers</h2>
        <ul className="cg-roles">
          {related.map((x) => (
            <li key={x.id}>
              <Link className="cg-role" href={`/careers/${x.slug}`} style={{ "--c": x.color } as React.CSSProperties}>
                <h3>{x.name}</h3>
                <p>{GUIDES[x.id].intro}</p>
                <span className={`tag cg-ease ${easeClass(x.ease)}`}>{x.ease}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 16 }}>
          <Link href="/careers">Compare all 10 marketing careers</Link>
        </p>
      </section>
    </article>
  );
}
