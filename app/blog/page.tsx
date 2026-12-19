import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/blog-posts";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { ogImages } from "@/lib/og";

const title = "Marketing career blog for freshers in India";
const description = "Practical guides for marketing freshers in India: getting a first job, CVs, interviews, portfolios, remote roles and which certifications are worth it.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", type: "website", images: ogImages(title, "Blog") },
};

const day = (d: string) => new Date(d + "T00:00:00+05:30").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function BlogIndex() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const ld = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_NAME} blog`,
    url: `${SITE}/blog`,
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <h1 className="rise">{title}</h1>
      <p className="lede rise">Straight answers to the questions freshers ask most, from your first CV to your first offer.</p>
      <ul className="grid" style={{ listStyle: "none", padding: 0, marginTop: 20 }}>
        {posts.map((p) => (
          <li key={p.slug}>
            <article className="card">
              <div className="row" style={{ gap: 6 }}>{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              <h2 style={{ margin: "10px 0 6px", fontSize: 22 }}><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
              <p className="muted" style={{ margin: 0 }}>{p.description}</p>
              <p className="muted" style={{ margin: "8px 0 0", fontSize: 14 }}>{day(p.date)}</p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
