import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { SITE, SITE_NAME, ldJson } from "@/lib/seo";
import { LINK_KEYS, LINK_LABELS, portfolioPath, prettyUrl, publishedPortfolio } from "@/lib/portfolio";
import "../../portfolio/portfolio.css";
import { ogImages } from "@/lib/og";

export const revalidate = 300;

type Props = { params: Promise<{ handle: string }> };

const load = cache((handle: string) => publishedPortfolio(handle));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await load((await params).handle);
  if (!p) return { title: "Portfolio not found", robots: { index: false } };
  const title = `${p.name} – Marketing portfolio`;
  const description = [p.headline, p.city && `Based in ${p.city}.`, `${p.role} marketing, ${p.experience}.`]
    .filter(Boolean)
    .join(" ")
    .slice(0, 158);
  const url = portfolioPath(p.handle);
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "profile", images: ogImages(title, "Marketing portfolio") },
  };
}

export default async function PortfolioPublic({ params }: Props) {
  const p = await load((await params).handle);
  if (!p) notFound();
  const url = SITE + portfolioPath(p.handle);
  const links = LINK_KEYS.filter((k) => p.links[k]).map((k) => ({ k, href: p.links[k]! }));

  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    ...(p.created_at && { dateCreated: p.created_at }),
    ...(p.updated_at && { dateModified: p.updated_at }),
    mainEntity: {
      "@type": "Person",
      name: p.name,
      url,
      ...(p.headline && { description: p.headline }),
      ...(p.city && { address: { "@type": "PostalAddress", addressLocality: p.city, addressCountry: "IN" } }),
      ...(p.skills.length && { knowsAbout: p.skills }),
      ...(links.length && { sameAs: links.filter((l) => l.k !== "cv").map((l) => l.href) }),
      ...(p.certifications.length && {
        hasCredential: p.certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.name,
          ...(c.issuer && { recognizedBy: { "@type": "Organization", name: c.issuer } }),
          ...(c.link && { url: c.link }),
        })),
      }),
    },
  };

  return (
    <article className="pf-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />

      <header className="pf-hero rise">
        <div className="pf-meta">
          <span className="tag">{p.role}</span>
          <span className="tag">{p.experience}</span>
          {p.city && <span className="muted">{p.city}</span>}
          {p.open_to_work && <span className="pf-open">Open to work</span>}
        </div>
        <h1>{p.name}</h1>
        {p.headline && <p className="pf-headline">{p.headline}</p>}
      </header>

      {p.bio && (
        <section className="pf-sec" aria-labelledby="pf-about">
          <h2 id="pf-about">About</h2>
          <p className="pf-bio">{p.bio}</p>
        </section>
      )}

      {p.skills.length > 0 && (
        <section className="pf-sec" aria-labelledby="pf-skills">
          <h2 id="pf-skills">Skills</h2>
          <ul className="pf-chips">{p.skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </section>
      )}

      {p.projects.length > 0 && (
        <section className="pf-sec" aria-labelledby="pf-projects">
          <h2 id="pf-projects">Projects</h2>
          <ul className="pf-projects">
            {p.projects.map((x, i) => (
              <li className="pf-project" key={i}>
                <h3>{x.title}</h3>
                {x.tags.length > 0 && <div className="row" style={{ gap: 6 }}>{x.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>}
                {x.what && <p>{x.what}</p>}
                {x.result && <p className="pf-result"><b>Result</b>{x.result}</p>}
                {x.link && (
                  <p><a href={x.link} target="_blank" rel="nofollow noopener noreferrer ugc">See the work <span className="muted">({prettyUrl(x.link)})</span></a></p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {p.certifications.length > 0 && (
        <section className="pf-sec" aria-labelledby="pf-certs">
          <h2 id="pf-certs">Certifications</h2>
          <ul className="pf-list">
            {p.certifications.map((c, i) => (
              <li key={i}>
                {c.link ? <a href={c.link} target="_blank" rel="nofollow noopener noreferrer ugc"><b>{c.name}</b></a> : <b>{c.name}</b>}
                {(c.issuer || c.year) && <span className="muted">{[c.issuer, c.year].filter(Boolean).join(", ")}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {links.length > 0 && (
        <section className="pf-sec" aria-labelledby="pf-links">
          <h2 id="pf-links">Links</h2>
          <ul className="pf-links">
            {links.map(({ k, href }) => (
              <li key={k}>
                <a href={href} target="_blank" rel="nofollow noopener noreferrer ugc me">
                  {LINK_LABELS[k].replace(/ \(.*\)$/, "")}
                  <small>{prettyUrl(href)}</small>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <aside className="card pf-cta">
        <h2>Studying marketing? Make your own portfolio</h2>
        <p className="muted" style={{ margin: 0 }}>Free, one page, ready to share on your CV and LinkedIn.</p>
        <a className="btn" href="/portfolio">Make your own portfolio</a>
      </aside>
    </article>
  );
}
