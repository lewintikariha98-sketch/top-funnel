export function NotConfigured() {
  return (
    <div className="note err">
      The database isn't connected yet. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
      <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in Vercel, then redeploy.
    </div>
  );
}
