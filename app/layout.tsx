import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Top Funnel",
  description: "Jobs, CVs and skills for freshers and early-career marketers in India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap" rel="stylesheet" />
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
            <a href="/#jobs">Jobs</a>
            <a href="/post-job">Post a job</a>
          </nav>
        </header>
        <main className="shell">{children}</main>
        <Script src="/ga.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
