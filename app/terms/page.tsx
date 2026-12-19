import type { Metadata } from "next";
import "../info.css";
import { ogImages } from "@/lib/og";

const title = "Terms of use";
const description = "The simple rules for using Top Funnel: jobs, portfolios, free tools and posting a job.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title, description, url: "/terms", type: "website", images: ogImages("Terms of use", "Top Funnel") },
};

export default function Terms() {
  return (
    <article className="in-doc">
      <h1 className="rise">Terms of use</h1>
      <p className="lede rise">Top Funnel is free. In return, please use it honestly and remember that jobs and links belong to the companies that publish them.</p>
      <p className="muted">Last updated 19 December 2026.</p>

      <h2>Jobs</h2>
      <ul>
        <li>Jobs come from public company career pages and from employers who post on Top Funnel. The employer decides who to hire and is responsible for the job and its details.</li>
        <li>We check where listings come from and remove ones that look wrong, but we can&apos;t guarantee every detail. Always confirm the role on the employer&apos;s own site before you share personal documents.</li>
        <li>A real employer never asks you to pay to apply or to get a job. If anyone does, don&apos;t pay, and <a href="/contact">tell us</a>.</li>
      </ul>

      <h2>Your portfolio and what you submit</h2>
      <ul>
        <li>Only add work you actually did, and say honestly what your part was. Don&apos;t add other people&apos;s work, private client data or anything you don&apos;t have the right to share.</li>
        <li>You own what you add. By publishing, you let us show it on your public page and in the open to work list until you unpublish or delete it.</li>
        <li>We may hide or remove content that is false, offensive, spammy or breaks the law.</li>
      </ul>

      <h2>Posting a job</h2>
      <p>Post only real, current roles at your own company, with honest details. No fees for candidates, no multi-level marketing and no misleading pay. We review posts and may decline or remove any of them.</p>

      <h2>Free tools, guides and examples</h2>
      <p>Tools give estimates from the numbers you enter, and guides share general advice. Examples use made-up numbers and brands for learning. Check important decisions against your own data.</p>

      <h2>Links to other sites</h2>
      <p>We link to employers, publishers and tools we think are useful. Those sites have their own terms and privacy policies, and we are not responsible for them.</p>

      <h2>Fair use</h2>
      <p>Don&apos;t try to break the site, scrape it in bulk, spam forms or sign in as someone else. We may block access that harms the site or other users.</p>

      <h2>No guarantees</h2>
      <p>Top Funnel is provided as it is, for free. We work hard to keep it accurate and available, but we can&apos;t promise a job, an interview or that the site will always be up. As far as the law allows, we are not liable for losses from using it.</p>

      <h2>Changes and contact</h2>
      <p>We may update these terms and will change the date above when we do. These terms are governed by the laws of India. Questions? <a href="/contact">Send us a message</a>. See also our <a href="/privacy">privacy policy</a>.</p>
    </article>
  );
}
