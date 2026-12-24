export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";

export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_Publishable_key ||
  "";

export const supabaseSecretKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SECRET_KEY ||
  process.env.SUPABASE_Secret_key ||
  "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);
export const isSupabaseAdminConfigured = Boolean(supabaseUrl && supabaseSecretKey);

export const imagekit = {
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || "",
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY || "",
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY || "",
};
