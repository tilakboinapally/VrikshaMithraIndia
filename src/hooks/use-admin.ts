import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

type AdminState = {
  loading: boolean;
  session: Session | null;
  isAdmin: boolean;
};

/** Signed-in session plus whether that account is listed in public.admins. */
export function useAdmin(): AdminState {
  const [state, setState] = useState<AdminState>({ loading: !!supabase, session: null, isAdmin: false });

  useEffect(() => {
    if (!supabase) return;
    const db = supabase;
    let cancelled = false;

    const check = async (session: Session | null) => {
      if (!session) {
        if (!cancelled) setState({ loading: false, session: null, isAdmin: false });
        return;
      }
      const { data, error } = await db.rpc("is_admin");
      if (!cancelled) setState({ loading: false, session, isAdmin: !error && data === true });
    };

    db.auth.getSession().then(({ data }) => check(data.session));
    const { data: sub } = db.auth.onAuthStateChange((_event, session) => {
      // Defer so the Supabase client finishes its own work first.
      setTimeout(() => check(session), 0);
    });
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  return state;
}
