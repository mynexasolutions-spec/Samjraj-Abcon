"use server";

import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const safeNext = (value) => {
  const s = typeof value === "string" ? value : "";
  if (!s.startsWith("/admin") || s.startsWith("//") || s.includes("\n") || s.includes("\r")) return "/admin";
  return s;
};

export async function loginAction(prevState, formData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const next = safeNext(formData.get("next"));

  if (!email || !password) return { error: "Enter your email and password." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: "Enter a valid email address." };
  if (password.length > 200) return { error: "Password is too long." };

  const supabase = await createAuthClient();
  if (!supabase) return { error: "Authentication is not configured. Add the Supabase URL and publishable key in .env." };

  let result;
  try {
    result = await supabase.auth.signInWithPassword({ email, password });
  } catch {
    return { error: "Could not sign in right now. Please try again." };
  }

  if (result.error || !result.data?.user) return { error: "Incorrect email or password." };

  const admin = createAdminClient();
  if (!admin) {
    await supabase.auth.signOut();
    return { error: "Admin access is not configured. Add the Supabase service role key in .env." };
  }

  const { data: adminRow, error: adminError } = await admin
    .from("admin_users")
    .select("user_id")
    .eq("user_id", result.data.user.id)
    .maybeSingle();

  if (adminError || !adminRow) {
    await supabase.auth.signOut();
    return { error: "This account does not have admin access." };
  }

  redirect(next);
}
