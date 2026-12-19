import type { Metadata } from "next";
import "../info.css";
import { ogImages } from "@/lib/og";

const title = "About Top Funnel";
const description = "Top Funnel is a free home for marketing students and freshers in India: real jobs, CV templates, a portfolio builder, free tools and interview practice.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", type: "website", images: ogImages("Why Top Funnel exists", "About") },
};

export default function About() {
  return (
    <article className="in-doc">
      <h1 className="rise">Why Top Funnel exists</h1>
      <p className="lede rise">Getting your first marketing job in India is confusing. The advice is scattered, most job boards are not built for freshers, and nobody tells you what to show when you have no experience yet. Top Funnel puts the whole path in one free place.</p>

      <h2>What you can do here</h2>
      <ul className="in-grid">
        <li><a href="/jobs"><b>Find real jobs</b><span>Marketing roles from company career pages, checked against the employer&apos;s own listing.</span></a></li>
        <li><a href="/portfolio"><b>Build a portfolio</b><span>A shareable page for your projects, skills and certificates.</span></a></li>
        <li><a href="/cv-templates"><b>Make your CV</b><span>50 templates, each with a fresher version.</span></a></li>
        <li><a href="/tools"><b>Use free tools</b><span>Calculators and generators marketers use every week.</span></a></li>
        <li><a href="/practice"><b>Practise interviews</b><span>Case briefs with a timer, hints and a sample outline.</span></a></li>
        <li><a href="/glossary"><b>Learn the language</b><span>Marketing terms explained with formulas and examples.</span></a></li>
        <li><a href="/resources"><b>Find the best resources</b><span>Tools, free certificates, newsletters and communities.</span></a></li>
        <li><a href="/use-cases"><b>See it for your situation</b><span>Step-by-step plans for students, switchers, colleges and employers.</span></a></li>
      </ul>

      <h2>How we choose jobs</h2>
      <p>Jobs come from the public career pages of companies that hire marketers in India, plus employers who post directly on Top Funnel. Only marketing roles in India, or remote roles open to people in India, are kept. Every apply button goes to the employer&apos;s own page, so you always apply at the source. We do not list jobs from aggregator boards we cannot check.</p>

      <h2>What it costs</h2>
      <p>Nothing. Everything on Top Funnel is free for students and freshers, and posting a job is free for employers.</p>

      <h2>Who runs it</h2>
      <p>Top Funnel is built and run by Lewin, a marketer building the guide every fresher in India should have had. You can book a free 30-minute call with Lewin from the homepage for a CV review, role advice or interview prep.</p>

      <h2>Get in touch</h2>
      <p>Feedback, a bug, a job to list or a partnership idea? <a href="/contact">Send a message</a>. Read how we handle your data in the <a href="/privacy">privacy policy</a>.</p>
    </article>
  );
}
