"use client";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { browserClient } from "./supabase";

/** undefined while loading, null when signed out. */
export function useUser() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => {
    const db = browserClient();
    if (!db) return setUser(null);
    db.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const { data } = db.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  return user;
}
