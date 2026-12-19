import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import { AI_KICKER, crumbsLd } from "@/lib/ai";
import { PROMPTS, promptPath } from "@/lib/ai-prompts";
import { Crumbs } from "../Crumbs";
import { PromptLibrary } from "./PromptLibrary";

const title = "AI prompts for marketing students and freshers";
const description = `${PROMPTS.length} free, copy-ready AI prompts for marketing: audience research, social posts, ad copy, email subject lines, SEO, campaign analysis, GA4, SQL, strategy and job hunting. Each with a tip on checking the output.`;

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/ai/prompts" },
  openGraph: { title, description, url: "/ai/prompts", type: "website", images: ogImages("AI prompts for marketers", AI_KICKER) },
};

const TRAIL = [
  { name: "AI and automation", path: "/ai" },
  { name: "Prompt library", path: "/ai/prompts" },
];

export default function PromptsPage() {
  const ld = [
    crumbsLd(TRAIL),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: title,
      url: `${SITE}/ai/prompts`,
      numberOfItems: PROMPTS.length,
      itemListElement: PROMPTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: SITE + promptPath(p.slug) })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs trail={TRAIL} />
      <p className="ai-kicker rise">{AI_KICKER}</p>
      <h1 className="rise">AI prompt library for marketers</h1>
      <p className="lede rise">
        {PROMPTS.length} prompts grouped by the job you are doing. Replace the <mark className="ai-ph">[bracketed parts]</mark> with your own details, paste into any AI assistant, then check the output before you use it.
      </p>
      <p className="note">
        Never paste customer names, phone numbers, emails or confidential company data into an AI tool your company has not approved. Want a prompt for a task not listed here? Try the <Link href="/ai/prompt-builder">prompt builder</Link>.
      </p>
      <section className="ai-sec" style={{ marginTop: 24 }} aria-label="Prompts">
        <PromptLibrary />
      </section>
      <section className="ai-sec" aria-labelledby="next">
        <h2 id="next">Go further</h2>
        <ul className="ai-links">
          <li><Link href="/ai/prompt-builder">Build your own prompt</Link></li>
          <li><Link href="/ai/automations">Automation playbooks</Link></li>
          <li><Link href="/ai/tools">AI tools for marketers</Link></li>
          <li><Link href="/tools">Free marketing tools</Link></li>
        </ul>
      </section>
    </>
  );
}
