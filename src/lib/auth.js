import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createAuthClient } from "./supabase/server";
import { createAdminClient } from "./supabase/admin";

export const getAuthUser = cache(async () => {
  const supabase = await createAuthClient();
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getUser();
    return data?.user || null;
  } catch {
    return null;
  }
});

export const getAdminUser = cache(async () => {
  const user = await getAuthUser();
  if (!user) return null;
  const admin = createAdminClient();
  if (!admin) return null;
  try {
    const { data } = await admin.from("admin_users").select("user_id, email, full_name").eq("user_id", user.id).maybeSingle();
    if (!data) return null;
    return { userId: data.user_id, email: data.email, fullName: data.full_name || "" };
  } catch {
    return null;
  }
});

export async function requireAdmin() {
  const admin = await getAdminUser();
  if (!admin) redirect("/admin/login");
  return admin;
}
