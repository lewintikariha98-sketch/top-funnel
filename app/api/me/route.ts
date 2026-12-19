import { requestClient } from "@/lib/server";

export const dynamic = "force-dynamic";

/** Whether the visitor is signed in and an admin. Used by the homepage header link. */
export async function GET() {
  const db = await requestClient();
  if (!db) return Response.json({ signedIn: false, admin: false });
  const { data } = await db.auth.getUser();
  if (!data.user) return Response.json({ signedIn: false, admin: false }, { headers: { "cache-control": "no-store" } });
  const { data: admin } = await db.rpc("is_admin");
  return Response.json({ signedIn: true, admin: admin === true }, { headers: { "cache-control": "no-store" } });
}
