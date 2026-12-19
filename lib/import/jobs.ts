import type { SupabaseClient } from "@supabase/supabase-js";
import { COLORS } from "../jobs";
import { JOB_SOURCES, boardOf, type JobSource } from "./sources";
import { cut, get, toText, xmlItems, xmlTag } from "./text";

/** One job as read from a source, before it is shaped for the jobs table. */
type Raw = {
  id: string;
  title: string;
  company: string;
  location: string; // as the source writes it
  remote: boolean;
  html: string;
  url: string;
  salary?: string;
  tags?: string;
};

const MARKETING = /\b(marketing|marketer|growth|brand|branding|content|seo|sem|social media|performance|crm|campaigns?|communications?|pr|public relations|community|demand gen(eration)?|copywrit\w*|influencer|lifecycle|retention|e-?mail|acquisition|media buy\w*|paid (media|social|search)|go-to-market|gtm|creator|partnerships)\b/i;
const NOT_MARKETING = /\b(sdet|sde|testing|tester|qa|audit\w*|engineer\w*|developer|scientist|designer|architect|account executive|sales development|business development representative|sdr|bdr|recruit\w*|talent|finance|accountant|legal|counsel|security|devops|support engineer|customer success manager|product manager|data engineer)\b/i;
const SOFT_MARKETING = /\b(associate|executive|specialist|coordinator|manager|analyst|intern|trainee|strategist|creator|writer|editor)\b/i;
const OTHER_ROLES = /\b(sales|executive assistant|customer support|support agent|customer service|financial analyst|admin\w*|operations & admin|chat specialist|program manager|gtm operations|sales performance|account management|partner solutions|technical program|cst|escalations?|support|product management|program management|product design\w*|video editor|community & belonging|business development|business management|virtual assistant|pooling|lending partnerships|bank partnerships|graphic|presentation design|proposal)\b/i;
// Titles that name a region an Indian applicant can't work from.
const OTHER_REGION = /\b(germany|france|latam|emea|us hours|east or central us|north america|uk only|europe only)\b/i;
const TOO_SENIOR = /\b(director|head|vp|vice president|chief|cmo|principal|general manager|svp|evp)\b/i;

const INDIA = /\b(india|indian|bengaluru|bangalore|mumbai|bombay|delhi|ncr|gurgaon|gurugram|noida|hyderabad|pune|chennai|kolkata|ahmedabad|jaipur|kochi|chandigarh|indore|coimbatore|lucknow)\b/i;
const OPEN_TO_INDIA = /\b(anywhere|any location|worldwide|global|globally|apac|asia|asia[- ]pacific|south asia|all countries)\b/i;
const CITY: [RegExp, string][] = [
  [/bengaluru|bangalore/i, "Bengaluru"], [/mumbai|bombay/i, "Mumbai"], [/gurgaon|gurugram/i, "Gurugram"], [/noida/i, "Noida"],
  [/delhi|ncr/i, "Delhi NCR"], [/hyderabad/i, "Hyderabad"], [/pune/i, "Pune"], [/chennai/i, "Chennai"], [/kolkata/i, "Kolkata"],
  [/ahmedabad/i, "Ahmedabad"], [/jaipur/i, "Jaipur"], [/kochi/i, "Kochi"], [/chandigarh/i, "Chandigarh"], [/indore/i, "Indore"],
];

export function isMarketing(title: string, tags = "") {
  // Tags only help for company boards that file the role under Marketing; the title still has to look like a marketing job.
  const byTag = /(^|\s)marketing($|\s)/i.test(tags) && SOFT_MARKETING.test(title);
  return (MARKETING.test(title) || byTag) && !NOT_MARKETING.test(title) && !OTHER_ROLES.test(title) && !TOO_SENIOR.test(title) && !OTHER_REGION.test(title);
}

/** Where the job is, in words for the card, or null when it isn't open to someone living in India. */
export function placeFor(loc: string, remote: boolean): string | null {
  const l = loc || "";
  if (INDIA.test(l)) {
    const city = CITY.find(([re]) => re.test(l))?.[1];
    if (remote) return city ? `${city} or remote, India` : "Remote, India";
    return city ?? "India";
  }
  if (remote && OPEN_TO_INDIA.test(l)) return /apac|asia/i.test(l) ? "Remote, APAC" : "Remote, worldwide";
  return null;
}

export function levelFor(title: string): "Internship" | "Fresher" | "1–3 yrs" | "3+ yrs" {
  if (/\bintern(ship)?\b/i.test(title)) return "Internship";
  if (/\b(fresher|graduate|trainee|entry|junior|jr|apprentice|associate)\b/i.test(title)) return "Fresher";
  if (/\b(senior|sr|lead|manager|ii|iii)\b/i.test(title)) return "3+ yrs";
  return "1–3 yrs";
}

export function categoryFor(title: string): "Growth" | "Brand" | "Content" | "Performance" | "Product" {
  if (/product marketing|\bpmm\b|go-to-market|\bgtm\b/i.test(title)) return "Product";
  if (/performance|paid|\bsem\b|ppc|acquisition|media buy|\bads?\b|seo|search/i.test(title)) return "Performance";
  if (/content|social|copy|community|writer|editor|influencer|creator/i.test(title)) return "Content";
  if (/brand|\bpr\b|public relations|communications|creative|events?/i.test(title)) return "Brand";
  return "Growth";
}

const money = (n: number, cur: string) => {
  const c = cur.toUpperCase();
  if (c === "INR") return n >= 100000 ? `₹${+(n / 100000).toFixed(1)}L` : `₹${Math.round(n / 1000)}k`;
  const sym = c === "USD" ? "$" : c === "EUR" ? "€" : c === "GBP" ? "£" : c + " ";
  return n >= 1000 ? `${sym}${Math.round(n / 1000)}k` : `${sym}${n}`;
};

/** "₹6L–9L a year" or "$60k–80k a year" from numbers, or "" if there are none. */
export function pay(min?: number | null, max?: number | null, cur = "USD", per = "year"): string {
  const a = Number(min) || 0, b = Number(max) || 0;
  if (!a && !b) return "";
  const p = /month/i.test(per) ? "a month" : /hour/i.test(per) ? "an hour" : "a year";
  return `${a && b && a !== b ? `${money(a, cur)}–${money(b, cur)}` : money(a || b, cur)} ${p}`;
}

/* ---------- readers, one per kind of source ---------- */

type Any = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

async function read(src: JobSource): Promise<Raw[]> {
  switch (src.kind) {
    case "greenhouse": {
      const d = (await get(`https://boards-api.greenhouse.io/v1/boards/${src.slug}/jobs?content=true`)) as Any;
      return (d.jobs ?? []).map((j: Any) => ({
        id: String(j.id), title: j.title, company: src.company, location: [j.location?.name, ...(j.offices ?? []).map((o: Any) => o.name)].filter(Boolean).join("; "),
        remote: /remote|home[- ]based/i.test(j.location?.name ?? ""), html: j.content ?? "", url: j.absolute_url, tags: (j.departments ?? []).map((x: Any) => x.name).join(" "),
      }));
    }
    case "lever": {
      const d = (await get(`https://api.lever.co/v0/postings/${src.slug}?mode=json`)) as Any[];
      return (d ?? []).map((j: Any) => {
        const locs = [j.categories?.location, ...(j.categories?.allLocations ?? [])].filter(Boolean).join("; ");
        const sr = j.salaryRange;
        return {
          id: j.id, title: j.text, company: src.company, location: `${locs}${j.country ? "; " + j.country : ""}`,
          remote: j.workplaceType === "remote" || /remote/i.test(locs), url: j.hostedUrl,
          html: [j.description ?? j.descriptionPlain ?? "", ...(j.lists ?? []).map((l: Any) => `<h3>${l.text}</h3><ul>${l.content}</ul>`), j.additional ?? ""].join("\n"),
          salary: sr ? pay(sr.min, sr.max, sr.currency ?? "USD", sr.interval ?? "year") : "", tags: [j.categories?.team, j.categories?.department].filter(Boolean).join(" "),
        };
      });
    }
    case "ashby": {
      const d = (await get(`https://api.ashbyhq.com/posting-api/job-board/${src.slug}?includeCompensation=true`)) as Any;
      return (d.jobs ?? []).filter((j: Any) => j.isListed !== false).map((j: Any) => ({
        id: j.id, title: j.title, company: src.company,
        location: [j.location, ...(j.secondaryLocations ?? []).map((s: Any) => s.location), j.address?.postalAddress?.addressCountry].filter(Boolean).join("; "),
        remote: j.isRemote === true || j.workplaceType === "Remote" || /remote/i.test(j.location ?? ""), html: j.descriptionHtml ?? j.descriptionPlain ?? "",
        url: j.jobUrl, salary: j.compensation?.scrapeableCompensationSalarySummary ?? j.compensation?.compensationTierSummary ?? "", tags: [j.department, j.team].filter(Boolean).join(" "),
      }));
    }
    case "smartrecruiters": {
      const base = `https://api.smartrecruiters.com/v1/companies/${src.slug}/postings`;
      const list: Any[] = [];
      for (let offset = 0; offset < 300; offset += 100) {
        const d = (await get(`${base}?country=in&limit=100&offset=${offset}`)) as Any;
        list.push(...(d.content ?? []));
        if (offset + 100 >= (d.totalFound ?? 0)) break;
      }
      // The list has no description: read it only for marketing roles, and skip roles filed under Sales.
      // SmartRecruiters keeps very old postings live: only take ones released in the last 120 days.
      const fresh = (j: Any) => !j.releasedDate || Date.now() - Date.parse(j.releasedDate) < 120 * 864e5;
      const wanted = list.filter((j) => fresh(j) && j.function?.label !== "Sales" && isMarketing(j.name ?? "", j.function?.label ?? "")).slice(0, src.max ?? 40);
      return Promise.all(wanted.map(async (j): Promise<Raw> => {
        let html = "", url = `https://jobs.smartrecruiters.com/${src.slug}/${j.id}`;
        try {
          const d = (await get(`${base}/${j.id}`)) as Any;
          const sec = d.jobAd?.sections ?? {};
          html = ["jobDescription", "qualifications", "additionalInformation"].map((k) => sec[k]?.text ? `<h3>${sec[k].title ?? ""}</h3>${sec[k].text}` : "").join("\n");
          url = d.postingUrl || d.applyUrl || url;
        } catch { /* keep the list entry */ }
        return { id: j.id, title: j.name, company: src.company, location: j.location?.fullLocation ?? "", remote: j.location?.remote === true, html, url, tags: j.function?.label ?? "" };
      }));
    }
    case "himalayas": {
      const q = src.slug === "india" ? "country=India" : "worldwide=true";
      const jobs: Any[] = [];
      for (let page = 1; page <= 3; page++) {
        const d = (await get(`https://himalayas.app/jobs/api/search?q=marketing&${q}&page=${page}`)) as Any;
        jobs.push(...(d.jobs ?? []));
        if ((d.jobs ?? []).length < 20) break;
      }
      return jobs.map((j: Any) => ({
        id: String(j.guid ?? j.applicationLink), title: j.title, company: j.companyName,
        location: (j.locationRestrictions ?? []).length ? j.locationRestrictions.join("; ") : "Worldwide", remote: true,
        html: j.description ?? j.excerpt ?? "", url: j.applicationLink, salary: pay(j.minSalary, j.maxSalary, j.currency ?? "USD", j.salaryPeriod ?? "year"),
        tags: (j.parentCategories ?? []).join(" "),
      }));
    }
    case "remoteok": {
      const d = (await get("https://remoteok.com/api")) as Any[];
      return (d ?? []).filter((j: Any) => j && j.id && j.position).map((j: Any) => ({
        id: String(j.id), title: j.position, company: j.company, location: j.location || "Worldwide", remote: true,
        html: j.description ?? "", url: j.url, salary: pay(j.salary_min, j.salary_max, "USD"), tags: (j.tags ?? []).join(" "),
      }));
    }
    case "wwr": {
      const xml = String(await get(`https://weworkremotely.com/categories/remote-${src.slug}-jobs.rss`, "text"));
      return xmlItems(xml).map((b) => {
        const full = toText(xmlTag(b, "title"));
        const i = full.indexOf(": ");
        const region = toText(xmlTag(b, "region"));
        return {
          id: toText(xmlTag(b, "guid")) || toText(xmlTag(b, "link")), title: i > 0 ? full.slice(i + 2) : full, company: i > 0 ? full.slice(0, i) : "",
          location: /anywhere/i.test(region) ? "Worldwide" : [region, toText(xmlTag(b, "country"))].filter(Boolean).join("; "), remote: true,
          html: xmlTag(b, "description").replace(/^\s*&lt;img[^&]*?\/&gt;/i, ""), url: toText(xmlTag(b, "link")),
        };
      });
    }
    case "jobicy": {
      const d = (await get("https://jobicy.com/api/v2/remote-jobs?count=100&industry=marketing")) as Any;
      return (d.jobs ?? []).map((j: Any) => ({
        id: String(j.id), title: decodeTitle(j.jobTitle), company: j.companyName, location: /anywhere/i.test(j.jobGeo ?? "") ? "Worldwide" : j.jobGeo ?? "", remote: true,
        html: j.jobDescription ?? j.jobExcerpt ?? "", url: j.url,
        salary: pay(j.salaryMin ?? j.annualSalaryMin, j.salaryMax ?? j.annualSalaryMax, j.salaryCurrency ?? "USD", j.salaryPeriod ?? "year"),
        tags: [].concat(j.jobIndustry ?? []).join(" "),
      }));
    }
  }
}
const decodeTitle = (s: string) => toText(String(s ?? ""));

/* ---------- shaping and saving ---------- */

type Row = {
  source: string; source_id: string; title: string; company: string; location: string; remote: boolean; salary: string;
  category: string; level: string; description: string; apply_url: string; color: string; last_seen_at: string;
};

function colorFor(company: string) {
  let h = 0;
  for (const ch of company) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
}

function shape(src: JobSource, r: Raw, now: string): Row | null {
  const title = toText(r.title ?? "")
    .replace(/[\u00c0-\u00ff][\u0080-\u00bf\u0100-\u024f]+/g, "") // broken emoji from some boards
    .replace(/\p{Extended_Pictographic}|\uFE0F/gu, "")
    .replace(/\s*job code\s*\d+/i, "")
    .replace(/\s+/g, " ").trim();
  const company = toText(r.company ?? "").replace(/\s+/g, " ");
  if (title.length < 3 || company.length < 2 || !/^https:\/\//i.test(r.url ?? "")) return null;
  if (!isMarketing(title, r.tags)) return null;
  const where = placeFor(r.location, r.remote);
  if (!where) return null;
  let text = toText(r.html ?? "");
  if (text.length < 40) text = `${title} at ${company}. ${text} Read the full description and apply on ${company}'s site.`.trim();
  const board = boardOf(src.key);
  if (board) text = `Found on ${board.name} (${board.home.replace("https://", "")}).\n\n${text}`;
  const salary = cut((r.salary ?? "").replace(/\s+/g, " ").trim(), 40);
  return {
    source: src.key, source_id: cut(String(r.id), 200), title: cut(title, 90), company: cut(company, 60), location: cut(where, 60),
    remote: /remote/i.test(where), salary: salary.length >= 2 ? salary : "Not disclosed", category: categoryFor(title), level: levelFor(title),
    description: cut(text, 3990), apply_url: r.url, color: colorFor(company), last_seen_at: now,
  };
}

export type SourceResult = { source: string; found: number; kept: number; added: number; updated: number; closed: number; error?: string };

/** Reads every source, then adds new marketing jobs as live, refreshes ones already here and closes ones that are gone. */
export async function importJobs(db: SupabaseClient, only?: string[]): Promise<SourceResult[]> {
  const now = new Date().toISOString();
  const sources = JOB_SOURCES.filter((s) => !only?.length || only.includes(s.key));
  const read_ = await Promise.all(sources.map(async (s) => {
    try {
      const raw = await read(s);
      const seen = new Set<string>();
      const rows = raw.map((r) => shape(s, r, now)).filter((r): r is Row => !!r && !seen.has(r.source_id) && !!seen.add(r.source_id)).slice(0, s.max ?? 40);
      return { s, found: raw.length, rows };
    } catch (e) {
      return { s, found: 0, rows: [] as Row[], error: e instanceof Error ? e.message : String(e) };
    }
  }));

  const okKeys = read_.filter((x) => !x.error).map((x) => x.s.key);
  const existing = new Map<string, { id: string; status: string }>();
  for (let i = 0; i < okKeys.length; i += 50) {
    const { data, error } = await db.from("jobs").select("id,source,source_id,status").in("source", okKeys.slice(i, i + 50)).limit(10000);
    if (error) throw new Error(error.message);
    for (const j of data ?? []) existing.set(`${j.source}|${j.source_id}`, { id: j.id, status: j.status });
  }

  const results: SourceResult[] = [];
  for (const { s, found, rows, error } of read_) {
    const res: SourceResult = { source: s.key, found, kept: rows.length, added: 0, updated: 0, closed: 0, error };
    results.push(res);
    if (error) continue;
    const fresh = rows.filter((r) => !existing.has(`${r.source}|${r.source_id}`));
    const known = rows.filter((r) => existing.has(`${r.source}|${r.source_id}`));
    if (fresh.length) {
      const { error: e } = await db.from("jobs").insert(fresh.map((r) => ({ ...r, status: "approved", reviewed_at: now })));
      if (e) { res.error = e.message; continue; }
      res.added = fresh.length;
    }
    if (known.length) {
      const { error: e } = await db.from("jobs").upsert(known, { onConflict: "source,source_id" });
      if (e) { res.error = e.message; continue; }
      res.updated = known.length;
      const reopen = known.map((r) => existing.get(`${r.source}|${r.source_id}`)!).filter((x) => x.status === "closed").map((x) => x.id);
      if (reopen.length) await db.from("jobs").update({ status: "approved" }).in("id", reopen);
    }
    const here = new Set(rows.map((r) => r.source_id));
    const gone = [...existing].filter(([k, v]) => k.startsWith(s.key + "|") && v.status === "approved" && !here.has(k.slice(s.key.length + 1))).map(([, v]) => v.id);
    if (gone.length) {
      const { error: e } = await db.from("jobs").update({ status: "closed" }).in("id", gone);
      if (!e) res.closed = gone.length;
    }
  }
  return results;
}

/** Reads and filters every source without saving anything. Used to check the sources. */
export async function previewJobs(only?: string[]) {
  const now = new Date().toISOString();
  return Promise.all(JOB_SOURCES.filter((s) => !only?.length || only.includes(s.key)).map(async (s) => {
    try {
      const raw = await read(s);
      return { source: s.key, found: raw.length, rows: raw.map((r) => shape(s, r, now)).filter(Boolean) as Row[] };
    } catch (e) {
      return { source: s.key, found: 0, rows: [] as Row[], error: String(e) };
    }
  }));
}
