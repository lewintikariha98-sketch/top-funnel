import type { SupabaseClient } from "@supabase/supabase-js";
import { FEEDS, type Feed } from "./sources";
import { cut, decode, get, toText, xmlItems, xmlTag as tag } from "./text";

type Item = { title: string; url: string; excerpt: string; published_at: string | null };

/** Reads RSS 2.0 or Atom without a library. */
export function parseFeed(xml: string): Item[] {
  return xmlItems(xml).map((b) => {
    let url = tag(b, "link");
    if (!url) url = b.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)/i)?.[1] ?? b.match(/<link[^>]*href=["']([^"']+)/i)?.[1] ?? "";
    const date = tag(b, "pubDate") || tag(b, "published") || tag(b, "updated") || tag(b, "dc:date");
    const t = date ? new Date(date) : null;
    return {
      title: toText(tag(b, "title")).replace(/\s+/g, " "),
      url: decode(url).trim(),
      excerpt: toText(tag(b, "description") || tag(b, "summary") || tag(b, "content")).replace(/\s+/g, " "),
      published_at: t && !isNaN(t.getTime()) ? t.toISOString() : null,
    };
  });
}

export type FeedResult = { source: string; found: number; added: number; error?: string };

/** Saves new headlines from each feed: title, link, date and a short excerpt only. The full article stays on its own site. */
export async function importArticles(db: SupabaseClient): Promise<FeedResult[]> {
  const cutoff = Date.now() - 45 * 864e5;
  return Promise.all(FEEDS.map(async (f: Feed): Promise<FeedResult> => {
    try {
      const items = parseFeed(String(await get(f.url, "text")))
        .filter((i) => i.title.length >= 3 && /^https?:\/\//i.test(i.url) && (!i.published_at || Date.parse(i.published_at) > cutoff))
        .filter((i) => (!f.match || f.match.test(i.title)) && !(f.skip && f.skip.test(i.title)))
        .slice(0, f.max ?? 15);
      if (!items.length) return { source: f.source, found: 0, added: 0 };
      const rows = items.map((i) => ({
        kind: f.kind, source: f.source, title: cut(i.title, 220), url: i.url.slice(0, 1000), excerpt: cut(i.excerpt, 200),
        tag: f.tag ?? null, published_at: i.published_at,
      }));
      const { data, error } = await db.from("articles").upsert(rows, { onConflict: "url", ignoreDuplicates: true }).select("id");
      if (error) return { source: f.source, found: items.length, added: 0, error: error.message };
      return { source: f.source, found: items.length, added: data?.length ?? 0 };
    } catch (e) {
      return { source: f.source, found: 0, added: 0, error: e instanceof Error ? e.message : String(e) };
    }
  }));
}
