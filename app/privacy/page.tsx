import type { Metadata } from "next";
import "../info.css";
import { ogImages } from "@/lib/og";

const title = "Privacy policy";
const description = "What Top Funnel collects, why, who processes it, how long it is kept and how to see, correct or delete your data.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description, url: "/privacy", type: "website", images: ogImages("Privacy policy", "Top Funnel") },
};

export default function Privacy() {
  return (
    <article className="in-doc">
      <h1 className="rise">Privacy policy</h1>
      <p className="lede rise">Short version: we collect only what you type into a form, plus basic usage stats. We never sell your data. You can ask us to show, correct or delete it at any time.</p>
      <p className="muted">Last updated 19 December 2026.</p>

      <h2>Who we are</h2>
      <p>Top Funnel (top-funnel-nine.vercel.app) is a free website for marketing students and freshers in India, run by Lewin. In this policy, &quot;we&quot; means Top Funnel.</p>

      <h2>What we collect, and why</h2>
      <ul>
        <li><b>Job applications.</b> When you use the Apply form on a job: your name, email, and optionally your WhatsApp number, city, experience, a link to your CV and a note, plus the job you applied for. We keep these to help you with this and similar roles. They are not sent to the employer automatically: you still finish applying on the employer&apos;s own site.</li>
        <li><b>Call requests.</b> When you book a call or send a message: your name, a WhatsApp number or email, the topic, your preferred day and time, and your note. We use these to reply to you.</li>
        <li><b>Newsletter.</b> Your email address, to send the newsletter. Every email will have a way to unsubscribe.</li>
        <li><b>Your account.</b> If you sign in, your email address, used to send you a one-time sign-in link and to keep you signed in.</li>
        <li><b>Your portfolio.</b> Whatever you add to it: name, headline, city, bio, skills, projects, certificates and links. While unpublished, only you can see it. Once you publish, anyone with the link can see it and it appears in the <a href="/talent">open to work</a> list if you choose that option. You can unpublish or delete it at any time.</li>
        <li><b>Job posts.</b> If you post a job: the job details and the contact details you give, so we can review and publish it.</li>
        <li><b>Usage stats.</b> We record actions such as viewing a job, clicking Apply or using a tool, with the page, the time and a random ID stored in your browser (and your account ID if you are signed in). This shows us which features help people. We do not record what you type into the free tools: they run entirely in your browser.</li>
      </ul>

      <h2>Cookies and browser storage</h2>
      <ul>
        <li><b>Google Analytics 4</b> sets cookies to count visits and see how people use the site. Google processes this data under its own terms. You can block it with your browser settings or Google&apos;s opt-out add-on.</li>
        <li><b>Sign-in cookies</b> keep you signed in. They are needed for your account to work.</li>
        <li><b>Your browser&apos;s local storage</b> keeps things like saved jobs, the details you last used on the Apply form, and your practice answers, so you don&apos;t lose them. These stay on your device and are not sent to us, except where you submit a form.</li>
      </ul>

      <h2>Who processes your data for us</h2>
      <ul>
        <li><b>Supabase</b> stores the database and handles sign-in.</li>
        <li><b>Vercel</b> hosts the website.</li>
        <li><b>Google</b> provides Google Analytics.</li>
      </ul>
      <p>These providers may store data outside India. We don&apos;t sell or rent your data to anyone, and we don&apos;t share it with employers or advertisers.</p>

      <h2>Who can see it</h2>
      <p>Only Top Funnel&apos;s admin can see applications, call requests, newsletter sign-ups and usage records. Published portfolios are public by design.</p>

      <h2>How long we keep it</h2>
      <p>We keep form submissions and accounts until you ask us to delete them, or until they are no longer needed for the reason you gave them. Google Analytics data is kept for 14 months.</p>

      <h2>Your choices and rights</h2>
      <p>You can ask us to show you the data we hold about you, correct it, or delete it, and you can withdraw consent for anything you opted into, such as the newsletter. This includes your rights under India&apos;s Digital Personal Data Protection Act, 2023. To make a request or raise a complaint, <a href="/contact">send us a message</a> with the email or phone number you used. We will reply as soon as we can.</p>

      <h2>Children</h2>
      <p>Top Funnel is meant for students and job seekers aged 18 or over. If you are under 18, please don&apos;t submit your details.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update the date at the top of this page.</p>
    </article>
  );
}
