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
            <a href="/cv-templates">CVs</a>
            <a href="/careers">Careers</a>
            <a href="/blog">Blog</a>
            <a href="/post-job">Post a job</a>
            <AccountLink />
          </nav>
        </header>
        <main className="shell">{children}</main>
        <Script src="/ga.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
