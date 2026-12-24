import { createClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabasePublishableKey, supabaseUrl } from "./config";

let client = null;

// Public, read-only client. Requests are cached with a 60s revalidate window and the
// "content" tag; admin mutations call revalidatePath/revalidateTag for instant updates.
export function getPublicClient() {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(supabaseUrl, supabasePublishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: {
        fetch: (input, init) =>
          fetch(input, {
            ...init,
            next: { revalidate: 60, tags: ["content"] },
          }),
      },
    });
  }
  return client;
}
