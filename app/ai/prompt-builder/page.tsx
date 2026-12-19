import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import { AI_KICKER, crumbsLd } from "@/lib/ai";
import { Crumbs } from "../Crumbs";
import { Builder } from "./Builder";

const title = "AI prompt builder for marketing tasks";
const description =
  "Free prompt builder for marketers. Pick the task, audience, brand voice, channel, format and rules, and get a structured prompt with role, context, task, format and checks. Works with any AI assistant. Nothing is stored.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/ai/prompt-builder" },
  openGraph: { title, description, url: "/ai/prompt-builder", type: "website", images: ogImages(title, AI_KICKER) },
};

const TRAIL = [
  { name: "AI and automation", path: "/ai" },
  { name: "Prompt builder", path: "/ai/prompt-builder" },
];

export default function PromptBuilderPage() {
  const ld = [
    crumbsLd(TRAIL),
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "AI prompt builder for marketers",
      description,
      url: `${SITE}/ai/prompt-builder`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE },
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs trail={TRAIL} />
      <p className="ai-kicker rise">{AI_KICKER}</p>
      <h1 className="rise">{title}</h1>
      <p className="lede rise">
        Good prompts have the same parts: a role, context, a clear task, the format you want, and checks. Fill in the boxes and the prompt updates as you type. It runs in your browser and nothing is saved.
      </p>
      <Builder />
      <section className="ai-sec" aria-labelledby="why">
        <h2 id="why">Why this structure works</h2>
        <ul className="ai-list">
          <li><b>Role</b> sets the expertise and point of view of the answer.</li>
          <li><b>Context</b> gives the AI what it cannot know: your brand, audience and situation. Most weak answers come from missing context.</li>
          <li><b>Task</b> says exactly what to produce, in one or two sentences.</li>
          <li><b>Format and length</b> save you from reformatting the answer later.</li>
          <li><b>Rules and checks</b> reduce made-up facts and generic copy. You still need to check the output yourself.</li>
        </ul>
        <p className="note" style={{ marginTop: 16 }}>
          Prefer a ready-made prompt? Browse the <Link href="/ai/prompts">prompt library</Link>. Need a full brief instead? Try the <Link href="/tools/campaign-brief-generator">campaign brief generator</Link>.
        </p>
      </section>
    </>
  );
}
