import "server-only";
import { createClient } from "@supabase/supabase-js";
import { isSupabaseAdminConfigured, supabaseSecretKey, supabaseUrl } from "./config";

let client = null;

// Service-role client for admin mutations, auth checks and public enquiry inserts.
// Never import this file from a client component.
export function createAdminClient() {
  if (!isSupabaseAdminConfigured) return null;
  if (!client) {
    client = createClient(supabaseUrl, supabaseSecretKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: {
        fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
      },
    });
  }
  return client;
}
