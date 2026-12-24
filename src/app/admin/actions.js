"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createAuthClient } from "@/lib/supabase/server";
import { getEntity } from "@/lib/admin/entities";
import { loadOptionSets } from "@/lib/admin/options";
import { parseEntityPayload } from "@/lib/admin/validation";

const NOT_CONFIGURED = "Supabase admin access is not configured. Check the service role key in .env.";

function refreshPublicContent() {
  revalidateTag("content", "max");
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/robots.txt");
}

function friendlyDbError(error) {
  if (!error) return "Something went wrong. Please try again.";
  if (error.code === "23505") return "A record with this slug or key already exists. Please use a unique value.";
  if (error.code === "23503") return "A related record was not found. Please refresh and try again.";
  if (error.code === "23514") return "Some fields have invalid values. Please check the form.";
  if (error.code === "22P02") return "Some fields have an invalid format. Please check the form.";
  return error.message || "Could not save changes. Please try again.";
}

export async function saveEntity(entityKey, input) {
  await requireAdmin();
  const entity = getEntity(entityKey);
  if (!entity) return { ok: false, error: "Unknown content type." };

  const sb = createAdminClient();
  if (!sb) return { ok: false, error: NOT_CONFIGURED };

  const optionSets = await loadOptionSets(sb);
  const parsed = parseEntityPayload(entity, input, optionSets);
  if (!parsed.ok) return parsed;

  const rawId = input && typeof input === "object" ? input.id : null;
  const id = rawId === null || rawId === undefined || rawId === "" ? null : Number(rawId);

  if (entity.singleton) {
    try {
      const { error } = await sb
        .from(entity.table)
        .upsert({ ...parsed.values, id: 1 }, { onConflict: "id" })
        .select("id")
        .single();
      if (error) return { ok: false, error: friendlyDbError(error) };
      refreshPublicContent();
      return { ok: true, id: 1 };
    } catch (e) {
      return { ok: false, error: friendlyDbError(e) };
    }
  }

  if (id !== null) {
    if (!Number.isInteger(id) || id <= 0) return { ok: false, error: "Invalid record ID." };
    try {
      const { data, error } = await sb
        .from(entity.table)
        .update(parsed.values)
        .eq("id", id)
        .select("id")
        .maybeSingle();
      if (error) return { ok: false, error: friendlyDbError(error) };
      if (!data) return { ok: false, error: "That record no longer exists. Refresh the list and try again." };
      refreshPublicContent();
      return { ok: true, id: data.id };
    } catch (e) {
      return { ok: false, error: friendlyDbError(e) };
    }
  }

  if (entity.create === false) return { ok: false, error: "New records cannot be created for this section." };

  try {
    const { data, error } = await sb.from(entity.table).insert(parsed.values).select("id").single();
    if (error) return { ok: false, error: friendlyDbError(error) };
    refreshPublicContent();
    return { ok: true, id: data.id };
  } catch (e) {
    return { ok: false, error: friendlyDbError(e) };
  }
}

export async function deleteEntity(entityKey, id) {
  await requireAdmin();
  const entity = getEntity(entityKey);
  if (!entity) return { ok: false, error: "Unknown content type." };
  if (entity.singleton || entity.delete === false) return { ok: false, error: "This record cannot be deleted." };

  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return { ok: false, error: "Invalid record ID." };

  const sb = createAdminClient();
  if (!sb) return { ok: false, error: NOT_CONFIGURED };

  try {
    const { error } = await sb.from(entity.table).delete().eq("id", numericId);
    if (error) return { ok: false, error: friendlyDbError(error) };
    refreshPublicContent();
    return { ok: true };
  } catch (e) {
    return { ok: false, error: friendlyDbError(e) };
  }
}

export async function reorderEntity(entityKey, orderedIds) {
  await requireAdmin();
  const entity = getEntity(entityKey);
  if (!entity) return { ok: false, error: "Unknown content type." };
  if (!entity.reorder) return { ok: false, error: "Reordering is not available for this section." };
  if (!Array.isArray(orderedIds) || orderedIds.length > 500) return { ok: false, error: "Invalid order." };
  const ids = orderedIds.map(Number);
  if (ids.some((id) => !Number.isInteger(id) || id <= 0)) return { ok: false, error: "Invalid order." };

  const sb = createAdminClient();
  if (!sb) return { ok: false, error: NOT_CONFIGURED };

  try {
    const results = await Promise.all(
      ids.map((id, index) => sb.from(entity.table).update({ sort_order: index + 1 }).eq("id", id)),
    );
    const failed = results.find((r) => r.error);
    if (failed) return { ok: false, error: friendlyDbError(failed.error) };
    refreshPublicContent();
    return { ok: true };
  } catch (e) {
    return { ok: false, error: friendlyDbError(e) };
  }
}

export async function logoutAction() {
  const sb = await createAuthClient();
  if (sb) {
    try {
      await sb.auth.signOut();
    } catch {}
  }
  redirect("/admin/login");
}
