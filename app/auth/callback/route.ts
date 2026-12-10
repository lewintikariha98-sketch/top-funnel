import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { supabaseKey, supabaseReady, supabaseUrl } from "@/lib/supabase";

/** Finishes email-link and Google sign-in, then sends the user on. */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const n = url.searchParams.get("next") ?? "/post-job";
  const next = n.startsWith("/") && !n.startsWith("//") ? n : "/post-job";
  if (!code || !supabaseReady) return NextResponse.redirect(new URL("/login", url.origin));
  const jar = await cookies();
  const db = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => list.forEach(({ name, value, options }) => jar.set(name, value, options)),
    },
  });
  const { error } = await db.auth.exchangeCodeForSession(code);
  return NextResponse.redirect(new URL(error ? "/login" : next, url.origin));
}
