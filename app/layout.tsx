import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SITE, SITE_DESC, SITE_NAME } from "@/lib/seo";
import { AccountLink } from "./AccountLink";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  icons: { icon: "/favicon.svg", apple: "/apple-icon" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", images: [{ url: "/og", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/og"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        {/* Self-hosted Onest (same files as Google Fonts): no third-party round trip before first paint. */}
        <link rel="preload" href="/fonts/onest-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link href="/fonts/fonts.css" rel="stylesheet" />
      </head>
      <body>
        <header className="top">
          <a className="logo" href="/">
            <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
              <path d="M5 7h22l-8.5 10v7l-5 3V17z" fill="#3b4cff" />
              <ellipse cx="16" cy="7" rx="11" ry="2.6" fill="#d4f35a" />
              <circle cx="16" cy="29.4" r="1.8" fill="#ff6f9f" />
            </svg>
            <span>top</span> <b>funnel</b>
          </a>
          <nav>
            <a href="/jobs">Jobs</a>
            <a href="/tools">Tools</a>
            <a href="/ai">AI</a>
            <a href="/resources">Resources</a>
            <a href="/portfolio">Portfolio</a>
            <a href="/blog">Blog</a>
            <AccountLink />
          </nav>
        </header>
        <main className="shell">{children}</main>
        <footer className="foot">
          <div className="foot-in">
            <div>
              <h2>Get hired</h2>
              <a href="/jobs">Marketing jobs</a>
              <a href="/cv-templates">CV templates</a>
              <a href="/portfolio">Build your portfolio</a>
              <a href="/talent">Students open to work</a>
              <a href="/use-cases">Plans for your situation</a>
            </div>
            <div>
              <h2>Learn</h2>
              <a href="/careers">Career guides</a>
              <a href="/glossary">Marketing glossary</a>
              <a href="/practice">Practice cases</a>
              <a href="/blog">Blog</a>
            </div>
            <div>
              <h2>Do the work</h2>
              <a href="/tools">Free marketing tools</a>
              <a href="/ai">AI and automation</a>
              <a href="/ai/prompts">Prompt library</a>
              <a href="/resources">Resource library</a>
              <a href="/#read">Case studies and news</a>
            </div>
            <div>
              <h2>Hiring?</h2>
              <a href="/post-job">Post a job for free</a>
              <a href="/talent">Find marketing freshers</a>
              <a href="/use-cases/for-employers-and-startups">How to hire freshers</a>
            </div>
            <div>
              <h2>Top Funnel</h2>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </div>
          </div>
          <p className="muted">Top Funnel: the free home for marketing students and freshers in India.</p>
        </footer>
        <Script src="/ga.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
