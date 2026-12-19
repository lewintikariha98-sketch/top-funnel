import type { Metadata } from "next";
import Link from "next/link";
import { TOOLS, TOOL_CATEGORIES, toolPath } from "@/lib/tools";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";

const title = "Free marketing tools for students and freshers";
const description = "Free browser tools for marketing students in India: UTM builder, ad metrics and ROAS calculators, SERP preview, A/B test calculator, caption formatter, funnel planner and campaign brief template.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/tools" },
  openGraph: { title, description, url: "/tools", type: "website" },
};

export default function ToolsIndex() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: title,
      url: `${SITE}/tools`,
      numberOfItems: TOOLS.length,
      itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: SITE + toolPath(t.slug) })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Tools", item: SITE + "/tools" },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <nav aria-label="Breadcrumb">
        <ol className="tl-crumbs">
          <li><a href="/">Home</a></li>
          <li aria-current="page">Tools</li>
        </ol>
      </nav>
      <h1 className="rise">{title}</h1>
      <p className="lede rise">
        Quick calculators and checkers for the everyday parts of marketing work. They run in your browser, need no sign-up, and nothing you type is stored.
      </p>
      {TOOL_CATEGORIES.map((cat) => {
        const list = TOOLS.filter((t) => t.category === cat);
        if (!list.length) return null;
        const id = `cat-${cat.toLowerCase().replace(/[^a-z]+/g, "-")}`;
        return (
          <section className="tl-cat" key={cat} aria-labelledby={id}>
            <h2 id={id}>{cat}</h2>
            <ul className="tl-cards">
              {list.map((t) => (
                <li key={t.slug}>
                  <Link className="tl-card" href={toolPath(t.slug)}>
                    <b>{t.name}</b>
                    <span>{t.short}</span>
                    <em>Open tool →</em>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
