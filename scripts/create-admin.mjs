// Creates (or updates) an admin login and adds the user to public.admin_users.
// Usage:
//   node scripts/create-admin.mjs --email you@example.com --password "StrongPass!123"
//   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD="StrongPass!123" node scripts/create-admin.mjs
import { loadEnvFile } from "node:process";
import { createClient } from "@supabase/supabase-js";

try {
  loadEnvFile(".env");
} catch {
  // .env not present; rely on process env
}

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const positional = process.argv.slice(2).filter((value) => !value.startsWith("--"));
const email = arg("email") || positional[0] || process.env.ADMIN_EMAIL;
const password = arg("password") || positional[1] || process.env.ADMIN_PASSWORD;
const fullName = arg("name") || positional[2] || process.env.ADMIN_NAME || "Administrator";

if (!email || !password) {
  console.error("Usage: node scripts/create-admin.mjs --email <email> --password <password>");
  process.exit(1);
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
  console.error("Email must be a valid email address.");
  process.exit(1);
}
if (password.length < 8) {
  console.error("Password must be at least 8 characters.");
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_Secret_key || process.env.SUPABASE_SECRET_KEY;
if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_Secret_key (service role) in .env");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

const { data: list, error: listError } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
if (listError) {
  console.error("Could not list users:", listError.message);
  process.exit(1);
}

let user = list.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
if (user) {
  const { data, error } = await supabase.auth.admin.updateUserById(user.id, {
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });
  if (error) {
    console.error("Could not update user:", error.message);
    process.exit(1);
  }
  user = data.user;
  console.log(`Updated existing auth user ${email}`);
} else {
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });
  if (error) {
    console.error("Could not create user:", error.message);
    process.exit(1);
  }
  user = data.user;
  console.log(`Created auth user ${email}`);
}

const { error: adminError } = await supabase
  .from("admin_users")
  .upsert({ user_id: user.id, email, full_name: fullName }, { onConflict: "user_id" });
if (adminError) {
  console.error("Could not add admin_users row:", adminError.message);
  console.error("Have you applied supabase/migrations/0001_schema.sql?");
  process.exit(1);
}

console.log(`Admin access granted: ${email} (user id ${user.id})`);
