import type { Metadata } from "next";
import Link from "next/link";
import { CV_PAGES, CV_STYLES, CV_TIPS, cvPath } from "@/lib/cv-data";
import { SITE, ldJson } from "@/lib/seo";
import { Sheet } from "./Sheet";
import "./cv.css";

const title = "Free Marketing CV Templates for Freshers in India";
const description =
  "50 free marketing CV templates for freshers in India: 10 roles, from digital marketing and SEO to social and brand, 5 styles each. Free to edit and download.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cv-templates" },
  openGraph: { title, description, url: "/cv-templates", type: "website", images: [{ url: "/og", width: 1200, height: 630 }] },
};

export default function CvTemplatesPage() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    itemListElement: CV_PAGES.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: SITE + cvPath(p.slug),
      name: `${p.label} resume template for freshers`,
    })),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Top Funnel", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "CV templates", item: SITE + "/cv-templates" },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(list) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
      <nav className="muted cvt-crumbs" aria-label="Breadcrumb">
        <a href="/">Home</a> / CV templates
      </nav>
      <h1 className="rise">Free marketing CV templates for freshers in India</h1>
      <p className="lede rise">
        Ten marketing roles, five styles each. Every template has a fresher version that swaps work history for your
        internship, projects and college roles, so you are not left with an empty page. Free to edit and download, no
        sign-up.
      </p>
      <div className="row rise">
        <a className="btn" href="/#cv">Edit and download a CV</a>
      </div>

      <section className="cvt-sec" aria-labelledby="roles">
        <h2 id="roles">Pick your role</h2>
        <ul className="cvt-cards">
          {CV_PAGES.map((p, i) => (
            <li key={p.slug}>
              <Link href={cvPath(p.slug)}>
                <Sheet r={p.r} style={CV_STYLES[i % CV_STYLES.length].id} label={`${p.label} fresher CV preview`} />
                <b>{p.label}</b>
                <span>{p.r.entry}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="cvt-sec" aria-labelledby="styles">
        <h2 id="styles">Five styles, same content</h2>
        <p className="lede">Switch style any time; your text stays put. If you are applying through a job portal, start with Classic.</p>
        <ul className="cvt-links">
          {CV_STYLES.map((s) => (
            <li key={s.id}>
              <span className="card" style={{ display: "block", padding: "16px 18px", borderRadius: 16 }}>
                <b>{s.name}</b>
                <span className="muted" style={{ display: "block" }}>{s.fit}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="cvt-sec" aria-labelledby="rules">
        <h2 id="rules">Five rules for a fresher CV</h2>
        <ol className="cvt-tips">
          {CV_TIPS.map(([h, t]) => (
            <li key={h}>
              <div>
                <b>{h}</b>
                <span>{t}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="cvt-cta">
        <h2>Ready to make yours?</h2>
        <p className="lede">Open any template, fill in your details and save it as a PDF.</p>
        <a className="btn" href="/#cv">Open the CV builder</a>
      </section>
    </>
  );
}
