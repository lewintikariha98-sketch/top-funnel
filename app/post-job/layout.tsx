import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Post a marketing job for free",
  description:
    "Hiring marketing freshers or interns in India? Post your role on Top Funnel for free. Every listing is reviewed and shown with its salary.",
  alternates: { canonical: "/post-job" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
