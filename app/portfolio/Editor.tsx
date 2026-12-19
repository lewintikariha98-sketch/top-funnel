"use client";
import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { browserClient } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";
import { track } from "@/lib/track";
import {
  EXPERIENCE, LIMITS, LINK_KEYS, LINK_LABELS, ROLES,
  cleanPortfolio, fromRow, handleProblem, normaliseHandle, portfolioPath, publishProblems,
  type Certification, type Experience, type LinkKey, type Role,
} from "@/lib/portfolio";
import { NotConfigured } from "../NotConfigured";

type ProjectDraft = { title: string; what: string; result: string; link: string; tags: string };
type Draft = {
  handle: string; name: string; headline: string; city: string; bio: string;
  role: Role; experience: Experience; open_to_work: boolean; published: boolean;
  links: Record<LinkKey, string>; skills: string; projects: ProjectDraft[]; certifications: Certification[];
};

const blankLinks = () => Object.fromEntries(LINK_KEYS.map((k) => [k, ""])) as Record<LinkKey, string>;
const blankProject = (): ProjectDraft => ({ title: "", what: "", result: "", link: "", tags: "" });
const blankCert = (): Certification => ({ name: "", issuer: "", link: "", year: "" });

function suggestHandle(u: User): string {
  const base = normaliseHandle(String(u.user_metadata?.full_name || u.email?.split("@")[0] || ""));
  return base.length >= 3 ? base.replace(/^-+|-+$/g, "") : "";
}

const BLANK = (u: User): Draft => ({
  handle: suggestHandle(u),
  name: String(u.user_metadata?.full_name ?? ""),
  headline: "", city: "", bio: "", role: "Other", experience: "Fresher",
  open_to_work: true, published: false, links: blankLinks(), skills: "", projects: [blankProject()], certifications: [],
});

export function Editor() {
  const user = useUser();
  if (!browserClient()) return <NotConfigured />;
  if (user === undefined) return <p className="muted" aria-live="polite">Loading…</p>;
  if (!user) return <Pitch />;
  return <Form user={user} />;
}

function Pitch() {
  return (
    <div className="pf-stack">
      <section className="card pf-sec rise">
        <h2>Why bother with a portfolio?</h2>
        <p style={{ margin: 0 }}>
          A CV says what you studied. A portfolio shows what you did. Recruiters hiring freshers for marketing roles want proof
          that you can write, run a campaign or read numbers, and a link with real work is the quickest way to give it to them.
        </p>
        <h2 style={{ marginTop: 8 }}>Three tips before you start</h2>
        <ol className="pf-tips">
          <li><b>Pick real work over polished work.</b> A college fest you promoted, a friend&apos;s shop page you grew or a class project all count.</li>
          <li><b>Lead with the result.</b> Say what changed because of you, using numbers only if you actually measured them.</li>
          <li><b>Keep it short.</b> Three strong projects beat eight weak ones. Recruiters skim.</li>
        </ol>
      </section>

      <section className="card pf-sec rise" aria-labelledby="pf-ex">
        <span className="pf-kicker" id="pf-ex">What a good project entry looks like</span>
        <div className="pf-example">
          <b>Instagram launch for a college fest</b>
          <p><span className="muted">What I did:</span> Planned a 3-week content calendar, wrote captions and ran two reels collabs with other college clubs.</p>
          <p><span className="muted">Result:</span> Write what really happened, for example how many people registered and how that compared with last year.</p>
          <div className="row" style={{ gap: 6 }}><span className="tag">Social</span><span className="tag">Content</span></div>
        </div>
        <p className="muted" style={{ margin: 0 }}>This is an example layout, not a real student&apos;s project.</p>
      </section>

      <div className="row">
        <a className="btn" href="/login?next=/portfolio">Sign in to start</a>
        <a className="btn soft" href="/talent">See student portfolios</a>
      </div>
      <p className="muted" style={{ margin: 0 }}>Sign-in is by email link, no password. Your page stays private until you choose to publish it.</p>
    </div>
  );
}

function Form({ user }: { user: User }) {
  const db = browserClient()!;
  const [d, setD] = useState<Draft>(() => BLANK(user));
  const [loaded, setLoaded] = useState(false);
  const [exists, setExists] = useState(false);
  const [savedHandle, setSavedHandle] = useState("");
  const [savedPublished, setSavedPublished] = useState(false);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [avail, setAvail] = useState<"" | "checking" | "free" | "taken" | "mine">("");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let live = true;
    db.from("portfolios").select("*").eq("user_id", user.id).maybeSingle().then(({ data, error }) => {
      if (!live) return;
      if (error) { setState("error"); setMsg("Couldn't load your portfolio. Refresh to try again."); }
      if (data) {
        const p = fromRow(data);
        setD({
          ...p,
          links: { ...blankLinks(), ...p.links } as Record<LinkKey, string>,
          skills: p.skills.join(", "),
          projects: p.projects.length ? p.projects.map((x) => ({ ...x, tags: x.tags.join(", ") })) : [blankProject()],
          certifications: p.certifications,
        });
        setExists(true);
        setSavedHandle(p.handle);
        setSavedPublished(p.published);
        setAvail("mine");
      }
      setLoaded(true);
    });
    return () => { live = false; };
  }, [db, user.id]);

  // Handle availability, checked shortly after typing stops.
  useEffect(() => {
    if (!loaded) return;
    if (timer.current) clearTimeout(timer.current);
    const h = d.handle;
    if (handleProblem(h)) return setAvail("");
    if (h === savedHandle) return setAvail("mine");
    setAvail("checking");
    timer.current = setTimeout(async () => {
      const { data } = await db.from("portfolios").select("user_id").eq("handle", h).maybeSingle();
      // Unpublished pages are hidden from others, so "free" here can still clash on save. Save reports that.
      setAvail(data && data.user_id !== user.id ? "taken" : "free");
    }, 450);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [d.handle, savedHandle, loaded, db, user.id]);

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => { setD((x) => ({ ...x, [k]: v })); setState("idle"); };
  const field = (k: "name" | "headline" | "city" | "bio") =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(k, e.target.value);
  const setProject = (i: number, k: keyof ProjectDraft, v: string) =>
    set("projects", d.projects.map((p, j) => (j === i ? { ...p, [k]: v } : p)));
  const setCert = (i: number, k: keyof Certification, v: string) =>
    set("certifications", d.certifications.map((c, j) => (j === i ? { ...c, [k]: v } : c)));

  function toClean(publish: boolean) {
    return cleanPortfolio({
      ...d,
      published: publish,
      skills: d.skills.split(","),
      projects: d.projects.map((p) => ({ ...p, tags: p.tags.split(",") })),
    });
  }

  async function save(publish: boolean) {
    const clean = toClean(publish);
    const hp = handleProblem(clean.handle);
    if (hp) { setState("error"); setMsg(`Page link: ${hp}`); return; }
    if (publish) {
      const probs = publishProblems(clean);
      if (probs.length) { setState("error"); setMsg(`Before you publish: ${probs.join(" ")}`); return; }
    }
    setState("saving");
    const { error } = await db.from("portfolios").upsert({ user_id: user.id, ...clean }, { onConflict: "user_id" });
    if (error) {
      setState("error");
      setMsg(error.code === "23505" ? "That page link is already taken. Try another." : "Couldn't save. Check your connection and try again.");
      if (error.code === "23505") setAvail("taken");
      return;
    }
    const wasPublished = savedPublished;
    setExists(true);
    setSavedHandle(clean.handle);
    setSavedPublished(clean.published);
    setD((x) => ({ ...x, handle: clean.handle, published: clean.published }));
    setAvail("mine");
    setState("saved");
    setMsg(clean.published ? "Saved. Your page is live." : "Saved. Your page is private until you publish it.");
    track("portfolio_save", { published: clean.published ? "yes" : "no", projects: clean.projects.length, skills: clean.skills.length });
    if (clean.published !== wasPublished) track("portfolio_publish", { action: clean.published ? "publish" : "unpublish", role: clean.role });
  }

  const url = typeof window !== "undefined" && savedHandle ? `${window.location.origin}${portfolioPath(savedHandle)}` : "";
  async function copy() {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  }

  if (!loaded) return <p className="muted" aria-live="polite">Loading your portfolio…</p>;

  const hp = d.handle ? handleProblem(d.handle) : null;

  return (
    <form className="pf-stack" onSubmit={(e) => { e.preventDefault(); save(d.published); }}>
      {exists && savedPublished && (
        <div className="note ok row" style={{ justifyContent: "space-between" }}>
          <span>Your page is live at <a href={portfolioPath(savedHandle)} target="_blank" rel="noopener">{url.replace(/^https?:\/\//, "")}</a></span>
          <span className="row" style={{ gap: 8 }}>
            <a className="btn sm soft" href={portfolioPath(savedHandle)} target="_blank" rel="noopener">View my page</a>
            <button type="button" className="btn sm soft" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy link"}</button>
          </span>
        </div>
      )}

      <section className="card pf-sec">
        <h2>The basics</h2>
        <label>Your page link
          <div className="pf-handle">
            <span aria-hidden="true">/p/</span>
            <input
              required aria-describedby="pf-handle-status" autoCapitalize="none" autoCorrect="off" spellCheck={false}
              maxLength={30} value={d.handle} placeholder="your-name"
              onChange={(e) => set("handle", normaliseHandle(e.target.value))}
            />
          </div>
          <span id="pf-handle-status" aria-live="polite"
            className={`pf-status ${hp || avail === "taken" ? "bad" : avail === "free" || avail === "mine" ? "ok" : ""}`}>
            {hp ?? (avail === "checking" ? "Checking…" : avail === "taken" ? "Taken. Try another." : avail === "free" ? "Available" : avail === "mine" ? "This is your link" : "3 to 30 characters: letters, numbers, hyphens")}
          </span>
        </label>
        <div className="grid two">
          <label>Full name<input required maxLength={LIMITS.name} autoComplete="name" value={d.name} onChange={field("name")} /></label>
          <label>City <small>(optional)</small><input maxLength={LIMITS.city} autoComplete="address-level2" value={d.city} onChange={field("city")} placeholder="Pune" /></label>
        </div>
        <label>Headline
          <input required maxLength={LIMITS.headline} value={d.headline} onChange={field("headline")} placeholder="BBA student who writes and runs social campaigns" />
          <span className="pf-count">{d.headline.length}/{LIMITS.headline}</span>
        </label>
        <div className="grid two">
          <label>Main area
            <select value={d.role} onChange={(e) => set("role", e.target.value as Role)}>
              {ROLES.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>
          <label>Experience
            <select value={d.experience} onChange={(e) => set("experience", e.target.value as Experience)}>
              {EXPERIENCE.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>
        </div>
        <label>About you <small>(optional)</small>
          <textarea maxLength={LIMITS.bio} value={d.bio} onChange={field("bio")} placeholder="Two or three lines: what you study, what kind of marketing you enjoy and what role you want next." />
          <span className="pf-count">{d.bio.length}/{LIMITS.bio}</span>
        </label>
        <label className="pf-switch"><input type="checkbox" checked={d.open_to_work} onChange={(e) => set("open_to_work", e.target.checked)} />Open to work (shows you in the talent directory once published)</label>
      </section>

      <section className="card pf-sec">
        <h2>Skills</h2>
        <p className="pf-help">Separate with commas. Up to {LIMITS.skills}.</p>
        <label>Skills
          <input value={d.skills} onChange={(e) => set("skills", e.target.value)} placeholder="Copywriting, Meta Ads, Canva, Google Analytics, SEO basics" />
        </label>
      </section>

      <section className="card pf-sec">
        <h2>Projects</h2>
        <p className="pf-help">Up to {LIMITS.projects}. Projects without a title are skipped.</p>
        {d.projects.map((p, i) => (
          <fieldset className="pf-group" key={i}>
            <legend>Project {i + 1}</legend>
            <label>Title<input maxLength={LIMITS.projectTitle} value={p.title} onChange={(e) => setProject(i, "title", e.target.value)} placeholder="Instagram launch for a college fest" /></label>
            <label>What you did<textarea style={{ minHeight: 100 }} maxLength={LIMITS.projectWhat} value={p.what} onChange={(e) => setProject(i, "what", e.target.value)} /></label>
            <label>Result <small>(only what you measured)</small><textarea style={{ minHeight: 80 }} maxLength={LIMITS.projectResult} value={p.result} onChange={(e) => setProject(i, "result", e.target.value)} /></label>
            <div className="grid two">
              <label>Link <small>(optional)</small><input type="url" inputMode="url" maxLength={LIMITS.url} value={p.link} onChange={(e) => setProject(i, "link", e.target.value)} placeholder="https://" /></label>
              <label>Tags <small>(comma separated, up to {LIMITS.projectTags})</small><input value={p.tags} onChange={(e) => setProject(i, "tags", e.target.value)} placeholder="Social, Content" /></label>
            </div>
            <div><button type="button" className="btn sm bad" onClick={() => set("projects", d.projects.filter((_, j) => j !== i))}>Remove project {i + 1}</button></div>
          </fieldset>
        ))}
        {d.projects.length < LIMITS.projects && (
          <div><button type="button" className="btn sm soft" onClick={() => set("projects", [...d.projects, blankProject()])}>Add a project</button></div>
        )}
      </section>

      <section className="card pf-sec">
        <h2>Certifications <small className="muted" style={{ fontWeight: 400 }}>(optional)</small></h2>
        {d.certifications.map((c, i) => (
          <fieldset className="pf-group" key={i}>
            <legend>Certification {i + 1}</legend>
            <div className="grid two">
              <label>Name<input maxLength={LIMITS.certName} value={c.name} onChange={(e) => setCert(i, "name", e.target.value)} placeholder="Google Ads Search Certification" /></label>
              <label>Issuer<input maxLength={LIMITS.certIssuer} value={c.issuer} onChange={(e) => setCert(i, "issuer", e.target.value)} placeholder="Google" /></label>
              <label>Link <small>(optional)</small><input type="url" inputMode="url" maxLength={LIMITS.url} value={c.link} onChange={(e) => setCert(i, "link", e.target.value)} placeholder="https://" /></label>
              <label>Year <small>(optional)</small><input inputMode="numeric" maxLength={4} value={c.year} onChange={(e) => setCert(i, "year", e.target.value)} placeholder="2026" /></label>
            </div>
            <div><button type="button" className="btn sm bad" onClick={() => set("certifications", d.certifications.filter((_, j) => j !== i))}>Remove certification {i + 1}</button></div>
          </fieldset>
        ))}
        {d.certifications.length < LIMITS.certs && (
          <div><button type="button" className="btn sm soft" onClick={() => set("certifications", [...d.certifications, blankCert()])}>Add a certification</button></div>
        )}
      </section>

      <section className="card pf-sec">
        <h2>Links <small className="muted" style={{ fontWeight: 400 }}>(optional)</small></h2>
        <p className="pf-help">Full links starting with https://. Anything that isn&apos;t a web link is dropped on save.</p>
        <div className="grid two">
          {LINK_KEYS.map((k) => (
            <label key={k}>{LINK_LABELS[k]}
              <input type="url" inputMode="url" maxLength={LIMITS.url} value={d.links[k]} placeholder="https://"
                onChange={(e) => set("links", { ...d.links, [k]: e.target.value })} />
            </label>
          ))}
        </div>
      </section>

      {(state === "error" || state === "saved") && (
        <div className={`note ${state === "error" ? "err" : "ok"}`} role="status">{msg}</div>
      )}

      <div className="pf-bar">
        <span className="muted">{savedPublished ? "Published" : exists ? "Private draft" : "Not saved yet"}</span>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn sm soft" disabled={state === "saving"}>{state === "saving" ? "Saving…" : "Save"}</button>
          {savedPublished ? (
            <button type="button" className="btn sm soft" disabled={state === "saving"} onClick={() => save(false)}>Unpublish</button>
          ) : (
            <button type="button" className="btn sm" disabled={state === "saving"} onClick={() => save(true)}>Save and publish</button>
          )}
          {savedHandle && savedPublished && <a className="btn sm soft" href={portfolioPath(savedHandle)} target="_blank" rel="noopener">View my page</a>}
        </div>
      </div>
    </form>
  );
}
