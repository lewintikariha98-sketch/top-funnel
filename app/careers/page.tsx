import type { Metadata } from "next";
import Link from "next/link";
import { MUSTS, ROLES, withArticle } from "@/lib/career-data";
import { GUIDES } from "@/lib/career-guides";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { easeClass } from "./ease";
import { ogImages } from "@/lib/og";

const title = "Marketing careers in India for freshers: 10 roles compared";
const description =
  "Compare 10 marketing careers in India for freshers: what each role does, the six skills it needs, how easy it is to break in and a free 16-week roadmap.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/careers" },
  openGraph: { title, description, url: "/careers", type: "website", images: ogImages(title, "Career guides") },
};

export default function CareersPage() {
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Careers", item: SITE + "/careers" },
    ],
  };
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Marketing career guides for freshers in India",
    itemListElement: ROLES.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE}/careers/${r.slug}`,
      name: `How to become ${withArticle(r.name)}`,
    })),
  };
  const groups = [
    { h: "Great first roles", p: "You can get hired straight out of college with a small portfolio.", test: (e: string) => e.startsWith("Great") },
    { h: "Good with an internship", p: "Freshers get in, usually after one internship or a project with real numbers.", test: (e: string) => e.startsWith("Good") },
    { h: "Usually after 2–3 years", p: "Start in a related role first, then move across.", test: (e: string) => !e.startsWith("Great") && !e.startsWith("Good") },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson([crumbs, list]) }} />
      <nav aria-label="Breadcrumb">
        <ol className="cg-crumbs">
          <li><a href="/">Home</a></li>
          <li aria-current="page">Careers</li>
        </ol>
      </nav>
      <h1 className="rise">Marketing careers in India for freshers</h1>
      <p className="lede rise">
        Ten marketing roles, side by side. For each one: what the job looks like day to day, the six skills it needs, how
        easy it is to break in, and a free 16-week YouTube roadmap in English or Hindi.
      </p>
      <div className="row rise">
        <a className="btn" href="/#learn">Take the skill check</a>
        <a className="btn soft" href="/#cv">Free CV templates</a>
      </div>

      {groups.map((g) => {
        const roles = ROLES.filter((r) => g.test(r.ease));
        if (!roles.length) return null;
        return (
          <section className="cg-sec" key={g.h}>
            <h2>{g.h}</h2>
            <p className="muted">{g.p}</p>
            <ul className="cg-roles">
              {roles.map((r) => (
                <li key={r.id}>
                  <Link className="cg-role" href={`/careers/${r.slug}`} style={{ "--c": r.color } as React.CSSProperties}>
                    <h3>How to become {withArticle(r.name)}</h3>
                    <p>{GUIDES[r.id].intro}</p>
                    <span className={`tag cg-ease ${easeClass(r.ease)}`}>{r.ease}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section className="cg-sec">
        <h2>Skills every marketing role needs</h2>
        <p>
          Whichever role you pick, these show up in almost every fresher job description in India. Get comfortable with
          them early and every roadmap gets easier.
        </p>
        <div className="row" style={{ gap: 8 }}>
          {MUSTS.map((m) => (
            <span className="tag" key={m}>{m}</span>
          ))}
        </div>
      </section>

      <section className="cg-sec">
        <h2>How to choose your first marketing role</h2>
        <p>
          If you like writing, start with content, SEO or social media: they are great first roles and your work is easy
          to show. If you like numbers, growth, performance marketing and marketing analytics reward people who can read
          data, and an internship usually gets you in. Brand and product marketing are exciting, but most people reach
          them after two or three years in a nearby role, so treat them as a direction rather than a first application.
        </p>
        <p>
          Not sure? Rate yourself on each role&apos;s six skills in the free skill check. It shows how close you are to
          fresher-ready and which roadmap to start.
        </p>
      </section>

      <section className="card cg-cta">
        <h2>Ready to start?</h2>
        <p>Check your skills, grab a fresher CV template, then apply.</p>
        <div className="row">
          <a className="btn" href="/#learn">Take the skill check</a>
          <a className="btn soft" href="/#cv">Get a CV template</a>
          <Link className="btn soft" href="/jobs">See open roles</Link>
        </div>
      </section>
    </>
  );
}
