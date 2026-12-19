import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, postBySlug } from "@/lib/blog-posts";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

const LINK_NAMES: Record<string, string> = { "/jobs": "Live marketing jobs", "/cv-templates": "Free CV templates", "/careers": "Marketing career guides" };
const linkName = (path: string) =>
  LINK_NAMES[path] ??
  (path.startsWith("/careers/") ? `How to become a ${path.slice(9).replace(/-/g, " ")}` : path.startsWith("/cv-templates/") ? `${path.slice(14).replace(/-/g, " ")} CV template` : path)
    .replace(/\bseo\b/gi, "SEO").replace(/\bcrm\b/gi, "CRM").replace(/^./, (c) => c.toUpperCase());

const day = (d: string) => new Date(d + "T00:00:00+05:30").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  const url = `/blog/${p.slug}`;
  return {
    title: { absolute: `${p.title} | ${SITE_NAME}` },
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, url, type: "article", publishedTime: p.date },
  };
}

export default async function PostPage({ params }: Props) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  const url = `${SITE}/blog/${p.slug}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      dateModified: p.date,
      mainEntityOfPage: url,
      url,
      inLanguage: "en-IN",
      keywords: p.tags.join(", "),
      author: { "@type": "Organization", name: SITE_NAME, url: SITE },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: SITE + "/blog" },
        { "@type": "ListItem", position: 3, name: p.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  const more = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav aria-label="Breadcrumb">
        <ol className="cg-crumbs">
          <li><a href="/">Home</a></li>
          <li><Link href="/blog">Blog</Link></li>
          <li aria-current="page">{p.title}</li>
        </ol>
      </nav>
      <h1 className="rise">{p.title}</h1>
      <p className="muted rise" style={{ marginTop: -4 }}>By the {SITE_NAME} team · {day(p.date)}</p>

      <section className="cg-sec" aria-label="Short answer">
        <p className="lede" style={{ borderLeft: "4px solid var(--cob)", paddingLeft: 16 }}><strong>Short answer:</strong> {p.answer}</p>
      </section>

      {p.sections.map((s, i) => (
        <section className="cg-sec" key={s.h} aria-labelledby={`s${i}`}>
          <h2 id={`s${i}`}>{s.h}</h2>
          {s.p.map((t) => <p key={t.slice(0, 40)}>{t}</p>)}
          {s.list && <ul className="cg-list">{s.list.map((t) => <li key={t.slice(0, 40)}>{t}</li>)}</ul>}
        </section>
      ))}

      <section className="cg-sec" aria-labelledby="faq">
        <h2 id="faq">Questions freshers also ask</h2>
        {p.faq.map((f) => (
          <details key={f.q} style={{ marginBottom: 10 }}>
            <summary><strong>{f.q}</strong></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section className="cg-sec" aria-labelledby="next">
        <h2 id="next">Where to go next</h2>
        <div className="row">
          {p.related.map((r, i) => <a key={r} className={i === 0 ? "btn" : "btn soft"} href={r}>{linkName(r)}</a>)}
        </div>
      </section>

      <section className="cg-sec" aria-labelledby="more">
        <h2 id="more">More from the blog</h2>
        <ul className="cg-list">{more.map((m) => <li key={m.slug}><Link href={`/blog/${m.slug}`}>{m.title}</Link></li>)}</ul>
      </section>
    </article>
  );
}
