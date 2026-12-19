import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import { AI_KICKER, crumbsLd, faqLd } from "@/lib/ai";
import { PLAYBOOKS, playbookPath, type Difficulty } from "@/lib/ai-automations";
import { Crumbs } from "../Crumbs";

const title = "Marketing automation projects for students";
const description = `${PLAYBOOKS.length} no-code marketing automation playbooks you can build with test data and show in a portfolio: lead capture to Google Sheets, weekly GA4 reports, email flows, lead scoring, UTM tracking and more.`;

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/ai/automations" },
  openGraph: { title, description, url: "/ai/automations", type: "website", images: ogImages(title, AI_KICKER) },
};

const TRAIL = [
  { name: "AI and automation", path: "/ai" },
  { name: "Automation playbooks", path: "/ai/automations" },
];

const FAQ = [
  { q: "Do I need a paid tool to build these?", a: "Many automation and email tools offer a free plan or trial, but limits and pricing change often. Check each tool's current plan before you start, and build with test data so you can switch tools if needed." },
  { q: "Can I build these without a real company?", a: "Yes. Use a test form, a sample sheet with made-up data, Google's GA4 demo account, or an imaginary brand. Employers care that you understand the workflow and its risks." },
  { q: "Are WhatsApp and Instagram automations allowed?", a: "Only through official routes: the WhatsApp Business Platform and Meta's own tools or approved partners using official APIs, with the person's consent. Unofficial bots can get accounts banned and break platform terms." },
  { q: "How do I show an automation in my portfolio?", a: "A simple diagram of the flow, a short screen recording of it working with test data, and a paragraph on the problem it solves, what could go wrong, and what you would improve." },
];

const LEVELS: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];

export default function AutomationsIndex() {
  const ld = [
    crumbsLd(TRAIL),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: title,
      url: `${SITE}/ai/automations`,
      numberOfItems: PLAYBOOKS.length,
      itemListElement: PLAYBOOKS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: SITE + playbookPath(p.slug) })),
    },
    faqLd(FAQ),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs trail={TRAIL} />
      <p className="ai-kicker rise">{AI_KICKER}</p>
      <h1 className="rise">Automation playbooks for marketing students</h1>
      <p className="lede rise">
        {PLAYBOOKS.length} real workflows marketing teams run every day, written so you can build them with no code and test data. Each one covers the goal, tool options, steps, what can go wrong, and how to show it in a portfolio.
      </p>
      <p className="note">
        Steps are described in general terms because tool menus change often. Pricing and free plans change too, so check each tool&apos;s current plan before you start.
      </p>
      {LEVELS.map((lvl) => {
        const list = PLAYBOOKS.filter((p) => p.difficulty === lvl);
        if (!list.length) return null;
        const id = `lvl-${lvl.toLowerCase()}`;
        return (
          <section className="ai-sec" key={lvl} aria-labelledby={id}>
            <h2 id={id}>{lvl}</h2>
            <ul className="ai-cards">
              {list.map((p) => (
                <li key={p.slug}>
                  <Link className="ai-card" href={playbookPath(p.slug)}>
                    <b>{p.title}</b>
                    <span>{p.short}</span>
                    <span className="ai-meta">
                      <span className={`ai-diff ${p.difficulty}`}>{p.difficulty}</span>
                      <span className="tag">{p.time}</span>
                    </span>
                    <em>Open playbook →</em>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <section className="ai-sec" aria-labelledby="faq">
        <h2 id="faq">Questions people ask</h2>
        <div className="ai-qa">
          {FAQ.map((f) => (
            <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>
          ))}
        </div>
      </section>
      <section className="ai-sec" aria-labelledby="more">
        <h2 id="more">Keep going</h2>
        <ul className="ai-links">
          <li><Link href="/ai/tools">Automation tools to try</Link></li>
          <li><Link href="/ai/prompts">Prompt library</Link></li>
          <li><Link href="/glossary/marketing-automation">What is marketing automation?</Link></li>
          <li><Link href="/portfolio">Add a project to your portfolio</Link></li>
        </ul>
      </section>
    </>
  );
}
