import "server-only";

export async function loadOptionSets(sb) {
  if (!sb) return { services: [], blogCategories: [] };
  try {
    const [services, categories] = await Promise.all([
      sb.from("services").select("id, title").order("sort_order", { ascending: true }),
      sb.from("blog_categories").select("id, name").order("sort_order", { ascending: true }),
    ]);
    return {
      services: (services.data || []).map((r) => ({ value: String(r.id), label: r.title })),
      blogCategories: (categories.data || []).map((r) => ({ value: String(r.id), label: r.name })),
    };
  } catch {
    return { services: [], blogCategories: [] };
  }
}
