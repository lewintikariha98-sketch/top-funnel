import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import { AI_KICKER, AI_RESOURCES_PATH, AI_TOOLS, crumbsLd, type AiTool } from "@/lib/ai";
import { Crumbs } from "../Crumbs";

const title = "AI and automation tools for marketers";
const description =
  "A short, curated list of AI assistants and automation tools marketing students should know: ChatGPT, Claude, Gemini, Perplexity, Copilot, Canva, Notion, Zapier, Make, n8n, Apps Script, Looker Studio, Brevo and HubSpot.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/ai/tools" },
  openGraph: { title, description, url: "/ai/tools", type: "website", images: ogImages(title, AI_KICKER) },
};

const TRAIL = [
  { name: "AI and automation", path: "/ai" },
  { name: "Tools", path: "/ai/tools" },
];

const KINDS: AiTool["kind"][] = ["Assistant", "Research", "Design and docs", "Automation", "Reporting", "Email and CRM"];
const KIND_LABEL: Record<AiTool["kind"], string> = {
  Assistant: "AI assistants",
  Research: "Research with sources",
  "Design and docs": "Design and docs",
  Automation: "Automation",
  Reporting: "Reporting",
  "Email and CRM": "Email and CRM",
};

export default function AiToolsPage() {
  const ld = [
    crumbsLd(TRAIL),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: title,
      url: `${SITE}/ai/tools`,
      numberOfItems: AI_TOOLS.length,
      itemListElement: AI_TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: t.url })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs trail={TRAIL} />
      <p className="ai-kicker rise">{AI_KICKER}</p>
      <h1 className="rise">{title}</h1>
      <p className="lede rise">
        You do not need every tool. Learn one assistant well, one research tool that shows sources, and one automation tool. That covers most of what marketing teams ask freshers to do.
      </p>
      <p className="note">
        Plans, prices and features change often, so check each tool&apos;s website for what is available today. Top Funnel is not paid by any of these tools.
      </p>
      {KINDS.map((k) => {
        const list = AI_TOOLS.filter((t) => t.kind === k);
        if (!list.length) return null;
        const id = `kind-${k.toLowerCase().replace(/[^a-z]+/g, "-")}`;
        return (
          <section className="ai-sec" key={k} aria-labelledby={id}>
            <h2 id={id}>{KIND_LABEL[k]}</h2>
            <ul className="ai-cards">
              {list.map((t) => (
                <li key={t.name}>
                  <div className="ai-card">
                    <b>
                      <a className="ai-ext" href={t.url} target="_blank" rel="noopener noreferrer">
                        {t.name}<span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}> (opens in a new tab)</span>
                      </a>
                    </b>
                    <span>{t.use}</span>
                    <span><b style={{ fontSize: 14 }}>Tip:</b> {t.tip}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <section className="ai-sec" aria-labelledby="more">
        <h2 id="more">Put them to work</h2>
        <ul className="ai-links">
          <li><Link href="/ai/prompts">Prompt library</Link></li>
          <li><Link href="/ai/prompt-builder">Prompt builder</Link></li>
          <li><Link href="/ai/automations">Automation playbooks</Link></li>
          <li><Link href={AI_RESOURCES_PATH}>More AI resources</Link></li>
          <li><Link href="/resources/email-crm-tools">Email and CRM tools</Link></li>
          <li><Link href="/tools">Free Top Funnel tools</Link></li>
        </ul>
      </section>
    </>
  );
}
