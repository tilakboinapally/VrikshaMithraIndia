import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase is optional. Without VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
 * the public site still works with placeholder content, and the admin area
 * explains how to connect it. Only the public "anon" key belongs in the
 * browser; access is controlled by the row-level rules in supabase/migrations.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null;

export const isSupabaseConfigured = supabase !== null;

export function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error("The website database is not connected yet.");
  }
  return supabase;
}
