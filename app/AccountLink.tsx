"use client";
import { useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase";
import { useUser } from "@/lib/useUser";

/** "Sign in" for visitors, "Admin" for admins, nothing extra for other signed-in users. */
export function AccountLink() {
  const user = useUser();
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    const db = browserClient();
    if (!db || !user) return setAdmin(false);
    db.rpc("is_admin").then(({ data }) => setAdmin(data === true));
  }, [user]);
  if (user === undefined) return null;
  if (!user) return <a href="/login">Sign in</a>;
  return admin ? <a href="/admin">Admin</a> : null;
}
