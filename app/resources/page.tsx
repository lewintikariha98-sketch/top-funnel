import type { Metadata } from "next";
import Link from "next/link";
import { LAST_REVIEWED, LAST_REVIEWED_LABEL, RESOURCES, isInternal } from "@/lib/resources";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { Filter } from "./Filter";
import { ogImages } from "@/lib/og";

const title = "Free marketing tools, courses and resources for students in India";
const description =
  "The marketing student's bookmark: free analytics, SEO, design, email and AI tools, free courses and certifications, Indian newsletters, communities and inspiration, each linked to its official site.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/resources" },
  openGraph: { title, description, url: "/resources", type: "website", images: ogImages(title, "Resource library") },
};

export default function ResourcesPage() {
  const all = RESOURCES.flatMap((c) => c.items.map((r) => ({ ...r, category: c.name })));
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: `${SITE}/resources`,
      dateModified: LAST_REVIEWED,
      hasPart: RESOURCES.map((c) => ({ "@type": "WebPage", name: c.title, url: `${SITE}/resources/${c.slug}` })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Marketing resources for students",
      numberOfItems: all.length,
      itemListElement: all.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.name,
        url: isInternal(r.url) ? SITE + r.url : r.url,
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <h1 className="rise">Marketing resources for students</h1>
      <p className="lede rise">
        Every tool, free course, community and reading source worth knowing when you are starting out in marketing in India. Each link goes to the official site.
      </p>
      <p className="rs-reviewed">
        Last reviewed <time dateTime={LAST_REVIEWED}>{LAST_REVIEWED_LABEL}</time>. Plans and prices change, so check each site before you rely on a free plan.
      </p>

      <Filter categories={RESOURCES} />

      <section className="card rs-foot">
        <h2>Learn how to use them</h2>
        <p className="muted" style={{ fontSize: 15, margin: "0 0 16px" }}>
          Our blog has practical guides on CVs, portfolios, interviews and which certifications are worth your time.
        </p>
        <div className="row">
          <Link className="btn" href="/blog">Read the blog</Link>
          <Link className="btn soft" href="/careers">Pick a career roadmap</Link>
        </div>
      </section>
    </>
  );
}
