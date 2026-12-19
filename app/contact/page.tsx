import type { Metadata } from "next";
import "../info.css";
import { ogImages } from "@/lib/og";
import { ContactForm } from "./ContactForm";

const title = "Contact Top Funnel";
const description = "Send feedback, report a job or a bug, ask about your data, or talk about listing jobs and partnerships.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact", type: "website", images: ogImages("Get in touch", "Contact") },
};

export default function Contact() {
  return (
    <article className="in-doc">
      <h1 className="rise">Get in touch</h1>
      <p className="lede rise">Feedback, a broken link, a job that looks wrong, a question about your data or an idea to work together. We read every message.</p>
      <ContactForm />
      <p className="muted" style={{ marginTop: 18 }}>
        Want one-on-one help with your CV or career? Book a free 30-minute call from the <a href="/">homepage</a>. Hiring? <a href="/post-job">Post a job for free</a>.
      </p>
    </article>
  );
}
