import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { boardOf } from "@/lib/import/sources";
import { SITE, approvedJob, isOpen, jobPath, jobPostingLd, ldJson } from "@/lib/seo";
import { ApplyLink } from "../ApplyLink";
import { ogImages } from "@/lib/og";

export const revalidate = 300;

type Props = { params: Promise<{ id: string }> };

const where = (j: { remote: boolean; location: string }) => (j.remote ? "Remote, India" : j.location);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const j = await approvedJob((await params).id);
  if (!j) return { title: "Job not found", robots: { index: false } };
  const title = `${j.title} at ${j.company}, ${where(j)}`;
  const description = `${j.level} ${j.category.toLowerCase()} marketing role at ${j.company}. ${j.salary}. ${j.description}`
    .replace(/\s+/g, " ")
    .slice(0, 158);
  return {
    title,
    description,
    alternates: { canonical: jobPath(j) },
    openGraph: { title, description, url: jobPath(j), type: "website", images: ogImages(title, "Marketing job") },
    robots: isOpen(j) ? undefined : { index: false },
  };
}

export default async function JobPage({ params }: Props) {
  const seg = (await params).id;
  const j = await approvedJob(seg);
  if (!j) notFound();
  if (`/jobs/${seg}` !== jobPath(j)) permanentRedirect(jobPath(j));
  const open = isOpen(j);
  // Jobs from remote job boards: credit the board, and keep them out of Google job search as the boards ask.
  const board = boardOf(j.source);
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Top Funnel", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: "Jobs", item: SITE + "/jobs" },
      { "@type": "ListItem", position: 3, name: j.title, item: SITE + jobPath(j) },
    ],
  };
  return (
    <>
      {open && !board && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jobPostingLd(j)) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(crumbs) }} />
      <nav className="muted" aria-label="Breadcrumb" style={{ marginBottom: 14 }}>
        <Link href="/jobs">All jobs</Link> / {j.category}
      </nav>
      <article className="card rise">
        <div className="row" style={{ gap: 12 }}>
          <span
            aria-hidden="true"
            style={{ width: 44, height: 44, borderRadius: 12, background: j.color, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 20 }}
          >
            {j.company[0]}
          </span>
          <div>
            <b>{j.company}</b>
            <div className="muted">
              {where(j)} · posted {new Date(j.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </div>
          </div>
        </div>
        <h1 style={{ marginTop: 20 }}>{j.title}</h1>
        <div className="row" style={{ gap: 6 }}>
          <span className="tag">{j.level}</span>
          <span className="tag">{j.category} marketing</span>
          {j.remote && <span className="tag">Remote</span>}
          <span className="tag">{j.salary}</span>
        </div>
        {board && (
          <p className="muted" style={{ marginTop: 18 }}>
            Listed on <a href={j.apply_url || board.home} target="_blank" rel="noopener">{board.name}</a>. Apply there.
          </p>
        )}
        <p style={{ whiteSpace: "pre-wrap", marginTop: 22 }}>{j.description}</p>
        {open ? (
          <div className="row" style={{ marginTop: 24 }}>
            <ApplyLink
              href={j.apply_url}
              job={{ job_id: "db-" + j.id, job_title: j.title, company: j.company, job_category: j.category, job_level: j.level, remote: j.remote ? "yes" : "no" }}
            />
            <a className="btn soft" href="/#cv">Get a free CV template</a>
          </div>
        ) : (
          <p className="note" style={{ marginTop: 24 }}>This role has closed. <Link href="/jobs">See open roles</Link>.</p>
        )}
      </article>
    </>
  );
}
