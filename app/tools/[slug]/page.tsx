import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TOOLS, toolBySlug, toolPath } from "@/lib/tools";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";
import { WIDGETS } from "../widgets";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOOLS.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = toolBySlug((await params).slug);
  if (!t) return {};
  const url = toolPath(t.slug);
  // Keep acronyms like CAC, NPS and FAQ in capitals; lowercase ordinary first words.
  const lead = /^[A-Z]{2}/.test(t.name) ? t.name : t.name.charAt(0).toLowerCase() + t.name.slice(1);
  const title = `Free ${lead}`;
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description: t.description,
    alternates: { canonical: url },
    openGraph: { title, description: t.description, url, type: "website", images: ogImages(title, "Free marketing tool") },
  };
}

/** Three other tools: same category first, then the rest in list order. */
function related(slug: string, category: string) {
  const others = TOOLS.filter((x) => x.slug !== slug);
  return [...others.filter((x) => x.category === category), ...others.filter((x) => x.category !== category)].slice(0, 3);
}

export default async function ToolPage({ params }: Props) {
  const t = toolBySlug((await params).slug);
  const Widget = t && WIDGETS[t.slug];
  if (!t || !Widget) notFound();
  const url = SITE + toolPath(t.slug);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: t.name,
      description: t.description,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Tools", item: SITE + "/tools" },
        { "@type": "ListItem", position: 3, name: t.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav aria-label="Breadcrumb">
        <ol className="tl-crumbs">
          <li><a href="/">Home</a></li>
          <li><Link href="/tools">Tools</Link></li>
          <li aria-current="page">{t.name}</li>
        </ol>
      </nav>
      <h1 className="rise">{t.name}</h1>
      <p className="lede rise">{t.short} Free, runs in your browser, nothing is saved.</p>

      <Widget />

      <section className="tl-sec" aria-labelledby="how">
        <h2 id="how">How to use it</h2>
        <ol className="tl-steps">
          {t.steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </section>

      <section className="tl-sec" aria-labelledby="faq">
        <h2 id="faq">Questions people ask</h2>
        <div className="tl-qa">
          {t.faq.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="tl-sec" aria-labelledby="more">
        <h2 id="more">More free tools</h2>
        <ul className="tl-cards">
          {related(t.slug, t.category).map((x) => (
            <li key={x.slug}>
              <Link className="tl-card" href={toolPath(x.slug)}>
                <b>{x.name}</b>
                <span>{x.short}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 16 }}><Link href="/tools">See all tools</Link></p>
      </section>
    </article>
  );
}
