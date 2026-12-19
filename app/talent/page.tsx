import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/seo";
import { EXPERIENCE, ROLES, portfolioPath, talentDirectory } from "@/lib/portfolio";
import "../portfolio/portfolio.css";
import { ogImages } from "@/lib/og";

const title = "Marketing students and freshers open to work";
const description =
  "Browse portfolios of marketing students and freshers in India who are open to internships and jobs. Filter by area and experience, then reach out through their links.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/talent" },
  openGraph: { title, description, url: "/talent", type: "website", images: ogImages(title, "Open to work") },
};

type Props = { searchParams: Promise<{ role?: string | string[]; experience?: string | string[] }> };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function TalentPage({ searchParams }: Props) {
  const sp = await searchParams;
  const role = (ROLES as readonly string[]).includes(one(sp.role)) ? one(sp.role) : "";
  const experience = (EXPERIENCE as readonly string[]).includes(one(sp.experience)) ? one(sp.experience) : "";
  const people = await talentDirectory({ role, experience });
  const filtered = Boolean(role || experience);

  return (
    <div className="pf-stack">
      <div>
        <h1 className="rise">Student talent</h1>
        <p className="lede rise" style={{ marginBottom: 0 }}>
          Marketing students and freshers who have built a portfolio on {SITE_NAME} and are open to work. Every profile here was made by the student themselves.
        </p>
      </div>

      <form className="pf-filters" method="get" action="/talent" role="search" aria-label="Filter students">
        <label>Area
          <select name="role" defaultValue={role}>
            <option value="">All areas</option>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        <label>Experience
          <select name="experience" defaultValue={experience}>
            <option value="">Any</option>
            {EXPERIENCE.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        <button className="btn soft">Filter</button>
        {filtered && <Link className="btn soft" href="/talent">Clear</Link>}
      </form>

      {people.length ? (
        <>
          <p className="muted" style={{ margin: 0 }} aria-live="polite">
            {people.length} {people.length === 1 ? "student" : "students"}{filtered ? " match" : ""}
          </p>
          <ul className="pf-people">
            {people.map((p) => (
              <li key={p.handle}>
                <Link className="pf-person" href={portfolioPath(p.handle)}>
                  <div className="row" style={{ gap: 6 }}>
                    <span className="tag">{p.role}</span>
                    <span className="tag">{p.experience}</span>
                  </div>
                  <h2>{p.name}</h2>
                  {p.headline && <p>{p.headline}</p>}
                  <span className="muted">
                    {[p.city, `${p.projects.length} ${p.projects.length === 1 ? "project" : "projects"}`].filter(Boolean).join(" · ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="card pf-sec">
          <h2>{filtered ? "No one matches these filters yet" : "No portfolios here yet"}</h2>
          <p style={{ margin: 0 }}>
            {filtered
              ? "Try a different area or experience level, or clear the filters."
              : "This directory is new and only shows real students who have published their own portfolio. Yours could be the first one recruiters see."}
          </p>
          <div className="row">
            <a className="btn" href="/portfolio">Make your portfolio</a>
            {filtered && <Link className="btn soft" href="/talent">Clear filters</Link>}
          </div>
        </div>
      )}

      {people.length > 0 && (
        <aside className="card pf-cta">
          <h2>Want to be listed here?</h2>
          <p className="muted" style={{ margin: 0 }}>Build your portfolio, publish it and keep &quot;Open to work&quot; switched on.</p>
          <a className="btn" href="/portfolio">Make your portfolio</a>
        </aside>
      )}
    </div>
  );
}
