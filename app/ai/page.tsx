import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import { AI_BAD, AI_FAQ, AI_GOOD, AI_KICKER, AI_RESOURCES_PATH, AI_RULES, LEARNING_PATH, crumbsLd, faqLd } from "@/lib/ai";
import { PROMPTS } from "@/lib/ai-prompts";
import { PLAYBOOKS } from "@/lib/ai-automations";
import { Crumbs } from "./Crumbs";

const title = "AI and automation for marketing students";
const description =
  "Learn to use AI and no-code automation the way marketing teams do: a free prompt library, a prompt builder, automation playbooks for your portfolio, honest rules on facts and privacy, and a 4 week learning path.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/ai" },
  openGraph: { title, description, url: "/ai", type: "website", images: ogImages(title, AI_KICKER) },
};

const SECTIONS = [
  { href: "/ai/prompts", name: "Prompt library", text: `${PROMPTS.length} copy-ready prompts for research, copy, SEO, ads, analytics, strategy and job hunting.` },
  { href: "/ai/prompt-builder", name: "Prompt builder", text: "Pick the task, audience, voice and format. Get a structured prompt for any AI assistant." },
  { href: "/ai/automations", name: "Automation playbooks", text: `${PLAYBOOKS.length} no-code workflows you can build with test data and show in a portfolio.` },
  { href: "/ai/tools", name: "AI and automation tools", text: "A short list of assistants and automation tools marketers actually use, and what for." },
];

const ELSEWHERE = [
  { href: "/tools", label: "Free marketing tools" },
  { href: "/tools/campaign-brief-generator", label: "Campaign brief generator" },
  { href: "/tools/utm-builder", label: "UTM builder" },
  { href: "/tools/content-calendar-generator", label: "Content calendar generator" },
  { href: "/glossary/marketing-automation", label: "Marketing automation" },
  { href: "/glossary/aeo", label: "AEO" },
  { href: "/glossary/geo", label: "GEO" },
  { href: "/glossary/dpdp-act", label: "DPDP Act" },
  { href: "/glossary/lead-scoring", label: "Lead scoring" },
  { href: "/practice", label: "Practice cases" },
  { href: "/portfolio", label: "Build your portfolio" },
  { href: AI_RESOURCES_PATH, label: "AI resources" },
  { href: "/resources", label: "All resources" },
];

export default function AiHub() {
  const ld = [crumbsLd([{ name: "AI and automation", path: "/ai" }]), faqLd(AI_FAQ)];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs trail={[{ name: "AI and automation", path: "/ai" }]} />
      <p className="ai-kicker rise">{AI_KICKER}</p>
      <h1 className="rise">{title}</h1>
      <p className="lede rise">
        AI tools and automation are part of everyday marketing work now. This is a practical, honest guide to using them well: faster first drafts and cleaner reports, without wrong facts, generic copy or leaked customer data. Everything here is free and nothing you type is stored.
      </p>
      <div className="row rise">
        <Link className="btn" href="/ai/prompts">Browse prompts</Link>
        <Link className="btn soft" href="/ai/automations">See automation playbooks</Link>
      </div>

      <section className="ai-sec" aria-labelledby="sections">
        <h2 id="sections">What is in this section</h2>
        <ul className="ai-cards">
          {SECTIONS.map((s) => (
            <li key={s.href}>
              <Link className="ai-card" href={s.href}>
                <b>{s.name}</b>
                <span>{s.text}</span>
                <em>Open →</em>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="ai-sec" aria-labelledby="good-bad">
        <h2 id="good-bad">What AI is good and bad at in marketing</h2>
        <p className="muted">Use it to go faster on work you understand. Do not use it to skip the thinking.</p>
        <div className="ai-split">
          <div className="ai-box good">
            <h3>Good at</h3>
            <dl>
              {AI_GOOD.map((g) => (
                <div key={g.h}><dt>{g.h}</dt><dd>{g.p}</dd></div>
              ))}
            </dl>
          </div>
          <div className="ai-box bad">
            <h3>Be careful with</h3>
            <dl>
              {AI_BAD.map((g) => (
                <div key={g.h}><dt>{g.h}</dt><dd>{g.p}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="ai-sec" aria-labelledby="rules">
        <h2 id="rules">Five rules to work by</h2>
        <ol className="ai-list">
          {AI_RULES.map((r) => <li key={r}>{r}</li>)}
        </ol>
        <p className="note" style={{ marginTop: 16 }}>
          On disclosure: follow your company&apos;s policy and each platform&apos;s rules. Some platforms ask creators to label realistic AI-generated or altered media. Never use AI to create fake reviews, testimonials or endorsements.
        </p>
      </section>

      <section className="ai-sec" aria-labelledby="path">
        <h2 id="path">A 4 week learning path</h2>
        <p className="muted">A few hours a week. Each week ends with something you can show an interviewer.</p>
        <ol className="ai-weeks">
          {LEARNING_PATH.map((w) => (
            <li className="ai-week" key={w.n}>
              <header>
                <span>Week {w.n}</span>
                <h3>{w.title}</h3>
              </header>
              <p>{w.goal}</p>
              <ul className="ai-list">
                {w.tasks.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <p className="muted"><b>Proof for your portfolio:</b> {w.proof}</p>
              <ul className="ai-links">
                {w.links.map((l) => (
                  <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="ai-sec" aria-labelledby="interview">
        <h2 id="interview">How to prove it in an interview</h2>
        <ul className="ai-list">
          <li>Show one real piece of work: the prompt you used, the AI draft, and your edited final version.</li>
          <li>Explain what the AI got wrong and how you caught it. This shows judgment, which is what employers want.</li>
          <li>Demo one automation you built with test data, with a diagram and a short screen recording.</li>
          <li>Talk about privacy: what data you would never paste into a tool, and why.</li>
          <li>Be honest about what was AI and what was you.</li>
        </ul>
        <div className="row" style={{ marginTop: 16 }}>
          <Link className="btn soft sm" href="/portfolio">Add projects to your portfolio</Link>
          <Link className="btn soft sm" href="/practice">Try a practice case</Link>
        </div>
      </section>

      <section className="ai-sec" aria-labelledby="more">
        <h2 id="more">Related on Top Funnel</h2>
        <ul className="ai-links">
          {ELSEWHERE.map((l) => (
            <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
          ))}
        </ul>
      </section>

      <section className="ai-sec" aria-labelledby="faq">
        <h2 id="faq">Questions people ask</h2>
        <div className="ai-qa">
          {AI_FAQ.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
