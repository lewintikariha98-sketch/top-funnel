import type { Metadata } from "next";
import Link from "next/link";
import { SITE, approvedJobs, isOpen, jobPath, ldJson } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Marketing jobs and internships for freshers in India",
  description:
    "Fresh marketing jobs and internships across India: growth, brand, content, performance and product marketing. Salary shown on every listing.",
  alternates: { canonical: "/jobs" },
};

export default async function JobsPage() {
  const jobs = (await approvedJobs()).filter(isOpen);
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: jobs.map((j, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + jobPath(j), name: j.title })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(list) }} />
      <h1 className="rise">Marketing jobs and internships in India</h1>
      <p className="lede rise">
        Roles posted by employers and reviewed by us, with the salary on every listing. Freshers and interns welcome.
      </p>
      {jobs.length === 0 ? (
        <div className="card">
          <h2>New roles are on their way</h2>
          <p className="muted">No live listings right now. Browse sample roles and free CV templates on the home page meanwhile.</p>
          <div className="row" style={{ marginTop: 16 }}>
            <a className="btn" href="/#jobs">Browse jobs</a>
            <Link className="btn soft" href="/post-job">Post a job for free</Link>
          </div>
        </div>
      ) : (
        <ul className="grid" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {jobs.map((j) => (
            <li key={j.id}>
              <Link href={jobPath(j)} className="job" style={{ textDecoration: "none" }}>
                <h3>{j.title}</h3>
                <span className="muted">
                  {j.company} · {j.remote ? "Remote" : j.location}
                </span>
                <span className="row" style={{ gap: 6 }}>
                  <span className="tag">{j.level}</span>
                  <span className="tag">{j.category}</span>
                  <span className="tag">{j.salary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="muted" style={{ marginTop: 28 }}>
        Hiring? <Link href="/post-job">Post a marketing job for free</Link>.
      </p>
    </>
  );
}
