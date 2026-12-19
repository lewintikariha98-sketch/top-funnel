import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseReady, supabaseUrl } from "./supabase";

/** Supabase as the visitor: signed in if their session cookie is present, otherwise anonymous. */
export async function requestClient(): Promise<SupabaseClient | null> {
  if (!supabaseReady) return null;
  const jar = await cookies();
  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => {
        try { list.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch { /* read-only in some contexts */ }
      },
    },
  });
}

/** Supabase with the service role key, for the daily import only. Null until the key is set in Vercel. */
export function serviceClient(): SupabaseClient | null {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !key) return null;
  return createClient(supabaseUrl, key, { auth: { persistSession: false } });
}

/** The request's client if the signed-in user is an admin, else null. */
export async function adminClient(): Promise<SupabaseClient | null> {
  const db = await requestClient();
  if (!db) return null;
  const { data } = await db.auth.getUser();
  if (!data.user) return null;
  const { data: ok } = await db.rpc("is_admin");
  return ok === true ? db : null;
}

/** Trims a value to plain text of at most n characters. */
export function clip(v: unknown, n: number): string {
  return String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
}
