import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const supabaseReady = Boolean(supabaseUrl && supabaseKey);

let client: SupabaseClient | null = null;

/** Browser client. Returns null until the Supabase env vars are set. */
export function browserClient(): SupabaseClient | null {
  if (!supabaseReady) return null;
  client ??= createBrowserClient(supabaseUrl, supabaseKey);
  return client;
}
