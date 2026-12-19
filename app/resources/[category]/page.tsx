import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LAST_REVIEWED, LAST_REVIEWED_LABEL, RESOURCES, categoryBySlug, isInternal } from "@/lib/resources";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ResourceCard } from "../ResourceCard";
import { ogImages } from "@/lib/og";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return RESOURCES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = categoryBySlug((await params).category);
  if (!c) return {};
  const url = `/resources/${c.slug}`;
  return {
    title: { absolute: `${c.title} | ${SITE_NAME}` },
    description: c.description,
    alternates: { canonical: url },
    openGraph: { title: c.title, description: c.description, url, type: "article", images: ogImages(c.title, "Resource library") },
  };
}

export default async function CategoryPage({ params }: Props) {
  const c = categoryBySlug((await params).category);
  if (!c) notFound();
  const url = `${SITE}/resources/${c.slug}`;
  const others = RESOURCES.filter((x) => x.slug !== c.slug);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Resources", item: SITE + "/resources" },
        { "@type": "ListItem", position: 3, name: c.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: c.title,
      url,
      numberOfItems: c.items.length,
      itemListElement: c.items.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.name,
        url: isInternal(r.url) ? SITE + r.url : r.url,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav aria-label="Breadcrumb">
        <ol className="rs-crumbs">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/resources">Resources</Link></li>
          <li aria-current="page">{c.name}</li>
        </ol>
      </nav>
      <h1 className="rise">{c.title}</h1>
      <p className="lede rise rs-intro">{c.intro}</p>
      <p className="rs-reviewed">
        Last reviewed <time dateTime={LAST_REVIEWED}>{LAST_REVIEWED_LABEL}</time>. Plans change, so check each site before you rely on a free plan.
      </p>

      <section className="rs-sec" aria-labelledby="list">
        <h2 id="list" className="rs-sr">{c.name}</h2>
        <ul className="rs-list">
          {c.items.map((r) => (
            <ResourceCard r={r} category={c.slug} key={r.name} />
          ))}
        </ul>
      </section>

      <section className="rs-sec" aria-labelledby="faq">
        <h2 id="faq" style={{ marginBottom: 12 }}>Questions students ask</h2>
        <dl className="rs-qa">
          {c.faq.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rs-sec" aria-labelledby="more">
        <h2 id="more" style={{ marginBottom: 12 }}>More resources</h2>
        <ul className="rs-other">
          {others.map((o) => (
            <li key={o.slug}><Link href={`/resources/${o.slug}`}>{o.name}</Link></li>
          ))}
        </ul>
        <p className="muted" style={{ marginTop: 16 }}>
          <Link href="/resources">See every resource on one page</Link> or read practical guides on <Link href="/blog">the blog</Link>.
        </p>
      </section>
    </>
  );
}
