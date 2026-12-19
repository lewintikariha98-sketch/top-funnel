"use client";

import { useRef, useState } from "react";
import { Field, div, fmtNum, fmtPct, num, ok, useToolUse } from "./shared";

type Post = { id: number; likes: string; comments: string; shares: string; saves: string; reach: string };
type K = Exclude<keyof Post, "id">;

const COLS: { key: K; label: string }[] = [
  { key: "likes", label: "Likes" },
  { key: "comments", label: "Comments" },
  { key: "shares", label: "Shares" },
  { key: "saves", label: "Saves" },
  { key: "reach", label: "Reach" },
];

const n0 = (s: string) => (ok(num(s)) ? num(s) : 0);

export default function EngagementRate() {
  const touch = useToolUse("engagement-rate-calculator");
  const nextId = useRef(3);
  const [followers, setFollowers] = useState("12500");
  const [posts, setPosts] = useState<Post[]>([
    { id: 1, likes: "540", comments: "38", shares: "22", saves: "61", reach: "9800" },
    { id: 2, likes: "410", comments: "19", shares: "9", saves: "30", reach: "7200" },
  ]);
  const set = (id: number, k: K) => (val: string) => {
    touch();
    setPosts((p) => p.map((x) => (x.id === id ? { ...x, [k]: val } : x)));
  };
  const add = () => {
    touch();
    setPosts((p) => [...p, { id: nextId.current++, likes: "", comments: "", shares: "", saves: "", reach: "" }]);
  };
  const remove = (id: number) => {
    touch();
    setPosts((p) => p.filter((x) => x.id !== id));
  };

  const f = num(followers);
  const negative = (ok(f) && f < 0) || posts.some((p) => COLS.some((c) => ok(num(p[c.key])) && num(p[c.key]) < 0));
  const rows = posts.map((p, i) => {
    const inter = n0(p.likes) + n0(p.comments) + n0(p.shares) + n0(p.saves);
    const reach = num(p.reach);
    const has = COLS.slice(0, 4).some((c) => ok(num(p[c.key])));
    return { n: i + 1, inter, has, byF: div(inter, f) * 100, byR: ok(reach) && reach > 0 ? div(inter, reach) * 100 : NaN };
  });
  const counted = rows.filter((r) => r.has);
  const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
  const avgInter = avg(counted.map((r) => r.inter));
  const avgF = avg(counted.map((r) => r.byF).filter(ok));
  const reachRows = counted.filter((r) => ok(r.byR));
  const avgR = avg(reachRows.map((r) => r.byR));
  const several = counted.length > 1;

  return (
    <div className="tl-tool card">
      <Field label="Followers" hint="on the day you check" value={followers} onChange={(x) => { touch(); setFollowers(x); }} inputMode="numeric" />
      {posts.map((p, i) => (
        <div key={p.id} className="tl-rowcard" role="group" aria-labelledby={`er-post-${p.id}`}>
          <div className="tl-rowcard-top">
            <span id={`er-post-${p.id}`}>Post {i + 1}</span>
            {posts.length > 1 && (
              <button type="button" className="btn soft sm" onClick={() => remove(p.id)} aria-label={`Remove post ${i + 1}`}>Remove</button>
            )}
          </div>
          <div className="tl-fields c3">
            {COLS.map((c) => (
              <Field key={c.key} label={c.label} hint={c.key === "reach" ? "optional" : undefined} value={p[c.key]} onChange={set(p.id, c.key)} inputMode="numeric" />
            ))}
          </div>
        </div>
      ))}
      <div className="row">
        <button type="button" className="btn soft sm" onClick={add}>Add another post</button>
      </div>

      <div className="tl-out" aria-live="polite">
        <h3>{several ? `Average across ${counted.length} posts` : "Engagement rate"}</h3>
        {negative ? (
          <p className="note err" style={{ margin: 0 }}>Numbers cannot be negative. Check your inputs.</p>
        ) : !counted.length ? (
          <p className="note err" style={{ margin: 0 }}>Add likes, comments, shares or saves for at least one post.</p>
        ) : (
          <>
            <dl className="tl-metrics">
              <div className="tl-metric">
                <dt>By followers</dt>
                <dd>{fmtPct(avgF)}</dd>
                <small>{ok(avgF) ? "interactions ÷ followers × 100" : "Needs a follower count above zero"}</small>
              </div>
              <div className="tl-metric">
                <dt>By reach</dt>
                <dd>{fmtPct(avgR)}</dd>
                <small>{ok(avgR) ? `interactions ÷ reach × 100${reachRows.length < counted.length ? `, from ${reachRows.length} posts with reach` : ""}` : "Add reach to see this"}</small>
              </div>
              <div className="tl-metric">
                <dt>Interactions per post</dt>
                <dd>{fmtNum(avgInter, 1)}</dd>
                <small>likes + comments + shares + saves</small>
              </div>
            </dl>
            {several && (
              <div className="tl-table-wrap">
                <table className="tl-table">
                  <caption className="tl-sr">Engagement rate for each post</caption>
                  <thead>
                    <tr><th scope="col">Post</th><th scope="col" className="num">Interactions</th><th scope="col" className="num">By followers</th><th scope="col" className="num">By reach</th></tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.n}>
                        <th scope="row">Post {r.n}</th>
                        <td className="num">{r.has ? fmtNum(r.inter) : "–"}</td>
                        <td className="num">{r.has ? fmtPct(r.byF) : "–"}</td>
                        <td className="num">{r.has ? fmtPct(r.byR) : "–"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
        <p className="tl-formula" style={{ margin: 0 }}>
          The average is the mean of each post&apos;s rate. Blank fields count as zero. What counts as a good rate varies by channel, industry and audience, so compare with your own past posts.
        </p>
      </div>
    </div>
  );
}
