import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { loadOptionSets } from "./options";

const NOT_CONFIGURED = "Supabase admin access is not configured. Check the service role key in .env.";

export async function getEntityRows(entity) {
  const sb = createAdminClient();
  if (!sb) return { rows: [], error: NOT_CONFIGURED };
  try {
    let query = sb.from(entity.table).select("*");
    if (entity.singleton) query = query.eq("id", 1).limit(1);
    const orderBy = entity.adminOrderBy || entity.orderBy;
    if (orderBy) {
      query = query.order(orderBy.column, { ascending: orderBy.ascending !== false });
    }
    const { data, error } = await query;
    if (error) return { rows: [], error: error.message };
    return { rows: data || [], error: null };
  } catch (e) {
    return { rows: [], error: e?.message || "Could not load records." };
  }
}

export async function getOptionSets() {
  const sb = createAdminClient();
  return loadOptionSets(sb);
}

export async function getNewEnquiryCount() {
  const sb = createAdminClient();
  if (!sb) return 0;
  try {
    const { count, error } = await sb
      .from("enquiries")
      .select("*", { count: "exact", head: true })
      .eq("status", "new");
    return error ? 0 : count || 0;
  } catch {
    return 0;
  }
}

async function safeCount(sb, table, filter) {
  try {
    let q = sb.from(table).select("*", { count: "exact", head: true });
    if (filter) q = filter(q);
    const { count, error } = await q;
    return error ? 0 : count || 0;
  } catch {
    return 0;
  }
}

export async function getDashboardData() {
  const sb = createAdminClient();
  if (!sb) {
    return { configured: false, error: NOT_CONFIGURED, counts: {}, recentEnquiries: [], recentPosts: [], seoRows: [] };
  }

  const [
    newEnquiries,
    totalEnquiries,
    services,
    publishedPosts,
    draftPosts,
    gallery,
    testimonials,
    heroBanners,
    faqs,
    recentEnquiriesResult,
    recentPostsResult,
    seoRowsResult,
  ] = await Promise.all([
    safeCount(sb, "enquiries", (q) => q.eq("status", "new")),
    safeCount(sb, "enquiries"),
    safeCount(sb, "services"),
    safeCount(sb, "blog_posts", (q) => q.eq("status", "published")),
    safeCount(sb, "blog_posts", (q) => q.eq("status", "draft")),
    safeCount(sb, "gallery_items"),
    safeCount(sb, "testimonials", (q) => q.eq("is_published", true)),
    safeCount(sb, "hero_banners", (q) => q.eq("is_active", true)),
    safeCount(sb, "faqs", (q) => q.eq("is_published", true)),
    sb.from("enquiries").select("id, name, phone, service, status, created_at").order("created_at", { ascending: false }).limit(6),
    sb
      .from("blog_posts")
      .select("id, title, status, updated_at, published_at")
      .order("updated_at", { ascending: false })
      .limit(5),
    sb.from("seo_settings").select("*").order("page_key"),
  ]);

  return {
    configured: true,
    error: null,
    counts: {
      newEnquiries,
      totalEnquiries,
      services,
      publishedPosts,
      draftPosts,
      gallery,
      testimonials,
      heroBanners,
      faqs,
    },
    recentEnquiries: recentEnquiriesResult.error ? [] : recentEnquiriesResult.data || [],
    recentPosts: recentPostsResult.error ? [] : recentPostsResult.data || [],
    seoRows: seoRowsResult.error ? [] : seoRowsResult.data || [],
  };
}
