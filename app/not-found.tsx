import "./info.css";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <article className="in-doc">
      <h1 className="rise">This page isn&apos;t here</h1>
      <p className="lede rise">The link may be old, or the job may have closed. Here is where most people head next.</p>
      <ul className="in-grid">
        <li><a href="/jobs"><b>Live marketing jobs</b><span>Fresh roles from company career pages.</span></a></li>
        <li><a href="/tools"><b>Free marketing tools</b><span>Calculators and generators, no sign-up.</span></a></li>
        <li><a href="/portfolio"><b>Build your portfolio</b><span>A shareable page for your work.</span></a></li>
        <li><a href="/"><b>Go to the homepage</b><span>Everything Top Funnel has, in one place.</span></a></li>
      </ul>
    </article>
  );
}
