// Browser-side Supabase client (safe anon key only).
// Used by Client Components for reads + inserts that RLS permits.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;

/**
 * Returns a singleton Supabase browser client, or `null` when env vars are
 * not configured. Callers should treat `null` as "use mock data" so the app
 * renders without a live backend during scaffolding.
 */
export function getSupabaseBrowser(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  browserClient ??= createClient(url, key);
  return browserClient;
}
