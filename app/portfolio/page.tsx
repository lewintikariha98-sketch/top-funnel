import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/seo";
import { Editor } from "./Editor";
import { ogImages } from "@/lib/og";

const title = "Build your marketing portfolio";
const description =
  "A free one-page marketing portfolio for students and freshers in India. Show your projects, results, skills and certificates, then share the link on your CV and LinkedIn.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: "/portfolio" },
  openGraph: { title, description, url: "/portfolio", type: "website", images: ogImages(title, "Portfolio builder") },
};

export default function PortfolioPage() {
  return (
    <div className="pf-stack">
      <div>
        <h1 className="rise">{title}</h1>
        <p className="lede rise" style={{ marginBottom: 0 }}>
          One clean page that shows what you have actually done in marketing. Free, and yours to share on your CV, LinkedIn or in a cold email.
        </p>
      </div>
      <Editor />
    </div>
  );
}
