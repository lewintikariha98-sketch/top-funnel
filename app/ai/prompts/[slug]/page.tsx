import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import { AI_KICKER, crumbsLd } from "@/lib/ai";
import { CATEGORY_TIPS, PROMPTS, promptBySlug, promptPath, relatedPrompts } from "@/lib/ai-prompts";
import { Crumbs } from "../../Crumbs";
import { CopyText } from "../../CopyText";
import { PromptText } from "../../PromptText";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROMPTS.map((p) => ({ slug: p.slug }));

const describe = (p: { title: string; when: string }) =>
  `Free AI prompt: ${p.title.charAt(0).toLowerCase()}${p.title.slice(1)}. ${p.when} Copy it, fill in the brackets, and check the output with our tip.`.slice(0, 300);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = promptBySlug((await params).slug);
  if (!p) return {};
  const url = promptPath(p.slug);
  const title = `AI prompt to ${p.title.charAt(0).toLowerCase()}${p.title.slice(1)}`;
  const description = describe(p);
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: ogImages(p.title, AI_KICKER) },
  };
}

export default async function PromptPage({ params }: Props) {
  const p = promptBySlug((await params).slug);
  if (!p) notFound();
  const trail = [
    { name: "AI and automation", path: "/ai" },
    { name: "Prompt library", path: "/ai/prompts" },
    { name: p.title, path: promptPath(p.slug) },
  ];
  const ld = [
    crumbsLd(trail),
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to use an AI prompt to ${p.title.charAt(0).toLowerCase()}${p.title.slice(1)}`,
      description: p.when,
      url: SITE + promptPath(p.slug),
      step: [
        { "@type": "HowToStep", name: "Copy the prompt", text: "Copy the prompt and paste it into any AI assistant." },
        { "@type": "HowToStep", name: "Fill in the placeholders", text: "Replace every part in square brackets with your own details. Remove personal data first." },
        { "@type": "HowToStep", name: "Check the output", text: p.check },
      ],
    },
  ];
  const related = relatedPrompts(p.slug, 4);
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <Crumbs trail={trail} />
      <p className="ai-kicker rise">{p.category} prompt</p>
      <h1 className="rise">{p.title}</h1>
      <p className="lede rise"><b>When to use it:</b> {p.when}</p>

      <section className="ai-prompt" aria-labelledby="prompt">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2 id="prompt" style={{ margin: 0, fontSize: 19 }}>The prompt</h2>
          <CopyText text={p.prompt} event="ai_prompt_copy" params={{ prompt: p.slug }} />
        </div>
        <PromptText text={p.prompt} />
        <p className="muted">Replace the highlighted <mark className="ai-ph">[brackets]</mark> with your details. Works with ChatGPT, Claude, Gemini, Copilot or any other assistant.</p>
      </section>

      <section className="ai-sec" aria-labelledby="check">
        <h2 id="check">Check the output</h2>
        <p className="ai-check">{p.check}</p>
      </section>

      <section className="ai-sec" aria-labelledby="adapt">
        <h2 id="adapt">How to adapt it</h2>
        <ul className="ai-list">
          <li>{p.adapt}</li>
          {CATEGORY_TIPS[p.category].map((t) => <li key={t}>{t}</li>)}
          <li>If the first answer is not right, reply with what is wrong and ask for another version, rather than starting over.</li>
        </ul>
      </section>

      {p.links?.length ? (
        <section className="ai-sec" aria-labelledby="useful">
          <h2 id="useful">Useful with this prompt</h2>
          <ul className="ai-links">
            {p.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
          </ul>
        </section>
      ) : null}

      <section className="ai-sec" aria-labelledby="related">
        <h2 id="related">Related prompts</h2>
        <ul className="ai-cards">
          {related.map((r) => (
            <li key={r.slug}>
              <Link className="ai-card" href={promptPath(r.slug)}>
                <b>{r.title}</b>
                <span>{r.when}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="row" style={{ marginTop: 16 }}>
          <Link className="btn soft sm" href="/ai/prompts">All {PROMPTS.length} prompts</Link>
          <Link className="btn soft sm" href="/ai/prompt-builder">Build your own prompt</Link>
        </div>
      </section>
    </article>
  );
}
