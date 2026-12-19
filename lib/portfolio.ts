// Student marketing portfolios: types, cleaning rules and public fetchers.
// Safe to import from client components: it does not use next/headers. Public pages read with the
// anonymous key (row level security only returns published rows), which keeps them cacheable.
import { createClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseReady, supabaseUrl } from "./supabase";

export const ROLES = ["Growth", "Brand", "Content", "Performance", "Product", "SEO", "Social", "Other"] as const;
export const EXPERIENCE = ["Fresher", "Intern", "1–3 yrs"] as const;
export type Role = (typeof ROLES)[number];
export type Experience = (typeof EXPERIENCE)[number];

export const LINK_KEYS = ["linkedin", "website", "instagram", "x", "behance", "github", "cv"] as const;
export type LinkKey = (typeof LINK_KEYS)[number];
export const LINK_LABELS: Record<LinkKey, string> = {
  linkedin: "LinkedIn",
  website: "Website or blog",
  instagram: "Instagram",
  x: "X (Twitter)",
  behance: "Behance",
  github: "GitHub",
  cv: "CV (PDF or Drive link)",
};

export type Project = { title: string; what: string; result: string; link: string; tags: string[] };
export type Certification = { name: string; issuer: string; link: string; year: string };

export type Portfolio = {
  user_id: string;
  handle: string;
  name: string;
  headline: string;
  city: string;
  bio: string;
  role: Role;
  experience: Experience;
  open_to_work: boolean;
  published: boolean;
  links: Partial<Record<LinkKey, string>>;
  skills: string[];
  projects: Project[];
  certifications: Certification[];
  created_at?: string;
  updated_at?: string;
};

export const LIMITS = {
  name: 80,
  headline: 120,
  city: 60,
  bio: 1200,
  url: 500,
  skill: 40,
  skills: 20,
  projects: 8,
  projectTitle: 100,
  projectWhat: 600,
  projectResult: 300,
  projectTags: 5,
  tag: 30,
  certs: 10,
  certName: 120,
  certIssuer: 80,
} as const;

/** Handles that would clash with site pages or look official. */
const RESERVED = new Set([
  "admin", "api", "login", "logout", "portfolio", "talent", "jobs", "blog", "careers", "tools", "about",
  "help", "support", "settings", "top-funnel", "topfunnel", "official", "team", "null", "undefined",
]);

export const HANDLE_RE = /^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/;

/** Lowercases and strips anything that can't go in a handle. */
export function normaliseHandle(v: string): string {
  return v.toLowerCase().trim().replace(/[\s_.]+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-{2,}/g, "-").slice(0, 30);
}

/** Null when the handle is fine, otherwise a short reason. */
export function handleProblem(h: string): string | null {
  if (h.length < 3) return "Use at least 3 characters.";
  if (h.length > 30) return "Keep it to 30 characters or fewer.";
  if (!HANDLE_RE.test(h)) return "Use lowercase letters, numbers and hyphens. Don't start or end with a hyphen.";
  if (RESERVED.has(h)) return "That one is reserved. Try another.";
  return null;
}

const text = (v: unknown, n: number) => String(v ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, " ").trim().slice(0, n);
const line = (v: unknown, n: number) => text(v, n).replace(/\s+/g, " ");

/** Returns the URL if it is a plain http(s) link, else "". Adds https:// when the scheme is missing. */
export function cleanUrl(v: unknown): string {
  let s = line(v, LIMITS.url);
  if (!s) return "";
  if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" && u.protocol !== "http:") return "";
    if (!u.hostname.includes(".")) return "";
    return u.toString().slice(0, LIMITS.url);
  } catch {
    return "";
  }
}

const oneOf = <T extends string>(list: readonly T[], v: unknown, fallback: T): T =>
  (list as readonly string[]).includes(String(v)) ? (v as T) : fallback;

function cleanTags(v: unknown, max: number, n: number): string[] {
  const arr = Array.isArray(v) ? v : String(v ?? "").split(",");
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of arr) {
    const s = line(t, n);
    const k = s.toLowerCase();
    if (!s || seen.has(k)) continue;
    seen.add(k);
    out.push(s);
    if (out.length >= max) break;
  }
  return out;
}

export function cleanProject(p: Partial<Project> | null | undefined): Project {
  return {
    title: line(p?.title, LIMITS.projectTitle),
    what: text(p?.what, LIMITS.projectWhat),
    result: text(p?.result, LIMITS.projectResult),
    link: cleanUrl(p?.link),
    tags: cleanTags(p?.tags, LIMITS.projectTags, LIMITS.tag),
  };
}

export function cleanCert(c: Partial<Certification> | null | undefined): Certification {
  const y = line(c?.year, 4).replace(/\D/g, "");
  return {
    name: line(c?.name, LIMITS.certName),
    issuer: line(c?.issuer, LIMITS.certIssuer),
    link: cleanUrl(c?.link),
    year: /^(19|20)\d{2}$/.test(y) ? y : "",
  };
}

/** Everything the owner can edit, cleaned and trimmed to the database limits. Empty projects and certs are dropped. */
export function cleanPortfolio(p: Partial<Portfolio>): Omit<Portfolio, "user_id" | "created_at" | "updated_at"> {
  const links: Partial<Record<LinkKey, string>> = {};
  for (const k of LINK_KEYS) {
    const u = cleanUrl(p.links?.[k]);
    if (u) links[k] = u;
  }
  return {
    handle: normaliseHandle(p.handle ?? ""),
    name: line(p.name, LIMITS.name),
    headline: line(p.headline, LIMITS.headline),
    city: line(p.city, LIMITS.city),
    bio: text(p.bio, LIMITS.bio),
    role: oneOf(ROLES, p.role, "Other"),
    experience: oneOf(EXPERIENCE, p.experience, "Fresher"),
    open_to_work: p.open_to_work !== false,
    published: p.published === true,
    links,
    skills: cleanTags(p.skills, LIMITS.skills, LIMITS.skill),
    projects: (Array.isArray(p.projects) ? p.projects : []).map(cleanProject).filter((x) => x.title).slice(0, LIMITS.projects),
    certifications: (Array.isArray(p.certifications) ? p.certifications : []).map(cleanCert).filter((x) => x.name).slice(0, LIMITS.certs),
  };
}

/** Reasons a portfolio can't be published yet. Empty when it is ready. */
export function publishProblems(p: Pick<Portfolio, "handle" | "name" | "headline" | "projects">): string[] {
  const out: string[] = [];
  const h = handleProblem(p.handle);
  if (h) out.push(`Page link: ${h}`);
  if (!p.name) out.push("Add your name.");
  if (!p.headline) out.push("Add a one-line headline.");
  if (!p.projects.length) out.push("Add at least one project.");
  return out;
}

export const portfolioPath = (handle: string) => `/p/${handle}`;

/** Turns a raw database row into a safe Portfolio, whatever shape the JSON columns are in. */
export function fromRow(r: Record<string, unknown>): Portfolio {
  const c = cleanPortfolio(r as Partial<Portfolio>);
  return {
    ...c,
    handle: String(r.handle ?? c.handle),
    user_id: String(r.user_id ?? ""),
    created_at: r.created_at ? String(r.created_at) : undefined,
    updated_at: r.updated_at ? String(r.updated_at) : undefined,
  };
}

// ---------- public fetchers (server components, sitemap) ----------

const COLS = "user_id,handle,name,headline,city,bio,role,experience,open_to_work,published,links,skills,projects,certifications,created_at,updated_at";

function anon() {
  return createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
}

/** A published portfolio by handle, or null. */
export async function publishedPortfolio(handle: string): Promise<Portfolio | null> {
  const h = normaliseHandle(decodeURIComponent(handle || ""));
  if (!supabaseReady || !HANDLE_RE.test(h)) return null;
  const { data, error } = await anon().from("portfolios").select(COLS).eq("published", true).eq("handle", h).maybeSingle();
  if (error || !data) return null;
  return fromRow(data);
}

export type DirectoryFilter = { role?: string; experience?: string };

/** Published portfolios whose owners are open to work, newest edits first. */
export async function talentDirectory(f: DirectoryFilter = {}): Promise<Portfolio[]> {
  if (!supabaseReady) return [];
  let q = anon().from("portfolios").select(COLS).eq("published", true).eq("open_to_work", true);
  if (f.role && (ROLES as readonly string[]).includes(f.role)) q = q.eq("role", f.role);
  if (f.experience && (EXPERIENCE as readonly string[]).includes(f.experience)) q = q.eq("experience", f.experience);
  const { data, error } = await q.order("updated_at", { ascending: false }).limit(200);
  if (error || !data) return [];
  return data.map((r) => fromRow(r as Record<string, unknown>));
}

/** Handles and edit times of every published portfolio, for the sitemap. */
export async function publishedHandles(): Promise<{ handle: string; updated_at: string | null }[]> {
  if (!supabaseReady) return [];
  const { data, error } = await anon().from("portfolios").select("handle,updated_at").eq("published", true).limit(5000);
  if (error) throw error;
  return (data ?? []) as { handle: string; updated_at: string | null }[];
}

/** Display host for a link, e.g. "linkedin.com/in/asha". */
export function prettyUrl(u: string): string {
  try {
    const x = new URL(u);
    return (x.hostname.replace(/^www\./, "") + x.pathname.replace(/\/$/, "")).slice(0, 60);
  } catch {
    return u;
  }
}
