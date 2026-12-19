import { createClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseReady, supabaseUrl } from "./supabase";
import type { Job } from "./jobs";

export const SITE = "https://top-funnel-nine.vercel.app";
export const SITE_NAME = "Top Funnel";
export const SITE_DESC =
  "Marketing jobs and internships for freshers in India, with salaries on every card. Plus 50 free CV templates, a skill check and free learning roadmaps.";

/** How long a job counts as open for Google Jobs, counted from when it was posted. */
export const VALID_DAYS = 60;

export type PublicJob = Omit<Job, "status"> & { last_seen_at?: string | null; source?: string | null };
const COLS = "id,title,company,location,remote,salary,category,level,description,apply_url,color,created_at,last_seen_at,source";
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function db() {
  return createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
}

export async function approvedJobs(): Promise<PublicJob[]> {
  if (!supabaseReady) return [];
  const { data } = await db()
    .from("jobs")
    .select(COLS)
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(500);
  return (data ?? []) as PublicJob[];
}

/** Takes the URL segment ("marketing-intern-acme-<uuid>") and returns the approved job, if any. */
export async function approvedJob(segment: string): Promise<PublicJob | null> {
  const id = segment.match(UUID)?.[0];
  if (!supabaseReady || !id) return null;
  const { data } = await db().from("jobs").select(COLS).eq("status", "approved").eq("id", id).maybeSingle();
  return (data as PublicJob) ?? null;
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

export const jobPath = (j: Pick<PublicJob, "id" | "title" | "company">) =>
  `/jobs/${[slug(j.title), slug(j.company)].filter(Boolean).join("-")}-${j.id}`;

/** Posted jobs stay open VALID_DAYS; imported ones stay open while the daily import still finds them (plus a week). */
export const expiresAt = (j: Pick<PublicJob, "created_at" | "last_seen_at">) =>
  new Date(Math.max(new Date(j.created_at).getTime() + VALID_DAYS * 864e5, j.last_seen_at ? new Date(j.last_seen_at).getTime() + 7 * 864e5 : 0));

export const isOpen = (j: Pick<PublicJob, "created_at" | "last_seen_at">) => expiresAt(j).getTime() > Date.now();

/** Reads "₹4–6 LPA", "3.5 lakh", "₹15k/month" and the like. Returns null when unsure. */
export function salaryRange(s: string): { min: number; max: number; unit: "YEAR" | "MONTH" } | null {
  const t = s.toLowerCase().replace(/,/g, "");
  if (/\$|usd|€|eur|£|gbp/.test(t)) return null; // only rupee salaries go into structured data
  const nums = (t.match(/\d+(?:\.\d+)?/g) ?? []).map(Number).filter((n) => n > 0);
  if (!nums.length || nums.length > 2) return null;
  let unit: "YEAR" | "MONTH";
  let mult: number;
  if (/lpa|lakh|lac\b|\bl\b/.test(t)) {
    unit = "YEAR";
    mult = 100000;
  } else if (/month|\/mo\b|\bpm\b|stipend/.test(t)) {
    unit = "MONTH";
    mult = /\d\s*k\b|\dk/.test(t) ? 1000 : 1;
  } else return null;
  const [a, b = a] = nums.map((n) => Math.round(n * mult));
  return { min: Math.min(a, b), max: Math.max(a, b), unit };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** schema.org JobPosting, per Google's job posting structured data guidelines. */
export function jobPostingLd(j: PublicJob) {
  const pay = salaryRange(j.salary);
  const city = j.location.split(",")[0].trim();
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: j.title,
    description: esc(j.description)
      .split(/\n{2,}/)
      .map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`)
      .join(""),
    datePosted: j.created_at,
    validThrough: expiresAt(j).toISOString(),
    employmentType: j.level === "Internship" ? "INTERN" : "FULL_TIME",
    hiringOrganization: { "@type": "Organization", name: j.company },
    ...(j.remote
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: { "@type": "Country", name: "India" },
        }
      : {
          jobLocation: {
            "@type": "Place",
            address: { "@type": "PostalAddress", addressLocality: city, addressCountry: "IN" },
          },
        }),
    ...(pay && {
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "INR",
        value: { "@type": "QuantitativeValue", minValue: pay.min, maxValue: pay.max, unitText: pay.unit },
      },
    }),
    experienceRequirements:
      j.level === "Internship" || j.level === "Fresher"
        ? "no requirements"
        : { "@type": "OccupationalExperienceRequirements", monthsOfExperience: j.level === "3+ yrs" ? 36 : 12 },
    occupationalCategory: `${j.category} marketing`,
    directApply: false,
    url: SITE + jobPath(j),
  };
}

/** Safe to drop into <script type="application/ld+json">. */
export const ldJson = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");
