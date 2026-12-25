import { cache } from "react";
import { getPublicClient } from "./supabase/public";
import * as D from "./defaults";
import * as M from "./mappers";

const bySort = (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
const uniqueBy = (items, key) => {
  const seen = new Set();
  return items.filter((item) => {
    const value = key(item);
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
};

const defaultSite = () => M.mapSettings(D.defaultSettings, D.defaultSocialLinks);

export const getSiteConfig = cache(async () => {
  const sb = getPublicClient();
  if (!sb) return defaultSite();
  try {
    const [settings, socials] = await Promise.all([
      sb.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      sb.from("social_links").select("*").eq("is_active", true).order("sort_order"),
    ]);
    if (settings.error || !settings.data) return defaultSite();
    return M.mapSettings(settings.data, socials.error ? D.defaultSocialLinks : socials.data ?? []);
  } catch {
    return defaultSite();
  }
});

export const getHeroBanner = cache(async (placement) => {
  const fallback = () => {
    const row = D.defaultHeroBanners.find((b) => b.placement === placement && b.is_active);
    return row ? M.mapHeroBanner(row) : null;
  };
  const sb = getPublicClient();
  if (!sb) return fallback();
  try {
    const { data, error } = await sb
      .from("hero_banners")
      .select("*")
      .eq("placement", placement)
      .eq("is_active", true)
      .order("sort_order")
      .limit(1)
      .maybeSingle();
    if (error) return fallback();
    return data ? M.mapHeroBanner(data) : fallback();
  } catch {
    return fallback();
  }
});

export const getHomepageSections = cache(async () => {
  const sb = getPublicClient();
  let rows = D.defaultSections;
  if (sb) {
    try {
      const { data, error } = await sb.from("homepage_sections").select("*").order("sort_order");
      if (!error && data?.length) rows = data;
    } catch {}
  }
  const list = rows.map(M.mapSection).sort(bySort);
  const byKey = {};
  list.forEach((s) => {
    byKey[s.key] = s;
  });
  return { list, byKey };
});

export const getHighlights = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("highlights").select("*").eq("is_active", true).order("sort_order");
      if (!error) return (data || []).map(M.mapHighlight).sort(bySort);
    } catch {}
  }
  return D.defaultHighlights.map(M.mapHighlight).sort(bySort);
});

export const getBrands = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("brands").select("*").eq("is_active", true).order("sort_order");
      if (!error) return (data || []).map(M.mapBrand).sort(bySort);
    } catch {}
  }
  return D.defaultBrands.map(M.mapBrand).sort(bySort);
});

export const getReasons = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("reasons").select("*").eq("is_active", true).order("sort_order");
      if (!error) return (data || []).map(M.mapReason).sort(bySort);
    } catch {}
  }
  return D.defaultReasons.map(M.mapReason).sort(bySort);
});

export const getAmcPlans = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("amc_plans").select("*").eq("is_active", true).order("sort_order");
      if (!error) {
        return uniqueBy((data || []).map(M.mapAmcPlan), (plan) => JSON.stringify([plan.name, plan.forWhom, plan.visits, plan.features])).sort(bySort);
      }
    } catch {}
  }
  return D.defaultAmcPlans.map(M.mapAmcPlan).sort(bySort);
});

export const getAmcBenefits = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("amc_benefits").select("*").eq("is_active", true).order("sort_order");
      if (!error) {
        return uniqueBy((data || []).map(M.mapAmcBenefit), (benefit) => JSON.stringify([benefit.title, benefit.text])).sort(bySort);
      }
    } catch {}
  }
  return D.defaultAmcBenefits.map(M.mapAmcBenefit).sort(bySort);
});

export const getAmcPerks = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("amc_perks").select("*").eq("is_active", true).order("sort_order");
      if (!error) {
        return uniqueBy((data || []).map(M.mapAmcPerk), (perk) => JSON.stringify(perk.label)).sort(bySort);
      }
    } catch {}
  }
  return D.defaultAmcPerks.map(M.mapAmcPerk).sort(bySort);
});

export const getAboutContent = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("about_content").select("*").eq("id", 1).maybeSingle();
      if (!error && data) return M.mapAboutContent(data);
    } catch {}
  }
  return M.mapAboutContent(D.defaultAboutContent);
});

export const getAboutValues = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("about_values").select("*").eq("is_active", true).order("sort_order");
      if (!error) return (data || []).map(M.mapAboutValue).sort(bySort);
    } catch {}
  }
  return D.defaultAboutValues.map(M.mapAboutValue).sort(bySort);
});

export const getAudienceCards = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("audience_cards").select("*").eq("is_active", true).order("sort_order");
      if (!error) return (data || []).map(M.mapAudienceCard).sort(bySort);
    } catch {}
  }
  return D.defaultAudienceCards.map(M.mapAudienceCard).sort(bySort);
});

const defaultFaqFallback = () =>
  D.defaultFaqs.filter((f) => f.is_published)
    .map(M.mapFaq)
    .sort((a, b) => (a.categoryOrder ?? 0) - (b.categoryOrder ?? 0) || a.sortOrder - b.sortOrder);

export const getServices = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const [svc, faq] = await Promise.all([
        sb.from("services").select("*").eq("is_published", true).order("sort_order"),
        sb.from("faqs").select("*").eq("is_published", true).not("service_id", "is", null).order("sort_order"),
      ]);
      if (!svc.error && !faq.error) {
        const faqs = faq.data || [];
        return (svc.data || [])
          .map((row) => M.mapService(row, faqs.filter((f) => f.service_id === row.id)))
          .sort(bySort);
      }
    } catch {}
  }
  return D.defaultServices
    .filter((s) => s.is_published)
    .map((row) => M.mapService(row, D.defaultFaqs.filter((f) => f.service_id === row.id)))
    .sort(bySort);
});

export const getServiceBySlug = cache(async (slug) => {
  const list = await getServices();
  return list.find((s) => s.slug === slug) || null;
});

export const getFaqs = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("faqs").select("*").eq("is_published", true).order("sort_order");
      if (!error) return (data || []).map(M.mapFaq).sort(bySort);
    } catch {}
  }
  return defaultFaqFallback();
});

export const getProcessSteps = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("process_steps").select("*").eq("is_active", true).order("sort_order");
      if (!error) return (data || []).map(M.mapProcessStep).sort(bySort);
    } catch {}
  }
  return D.defaultProcessSteps.map(M.mapProcessStep).sort(bySort);
});

export const getSymptoms = cache(async () => {
  const services = await getServices();
  const slugById = Object.fromEntries(services.map((s) => [s.id, s.slug]));
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("symptoms").select("*").eq("is_active", true).order("sort_order");
      if (!error) return (data || []).map((r) => M.mapSymptom(r, slugById[r.service_id] || "")).sort(bySort);
    } catch {}
  }
  return D.defaultSymptoms
    .map((r) => M.mapSymptom(r, slugById[r.service_id] || ""))
    .sort(bySort);
});

export const getTestimonials = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("testimonials").select("*").eq("is_published", true).order("sort_order");
      if (!error) return (data || []).map(M.mapTestimonial).sort(bySort);
    } catch {}
  }
  return [];
});

export const getBlogCategories = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("blog_categories").select("*").order("sort_order");
      if (!error) return (data || []).map(M.mapBlogCategory).sort(bySort);
    } catch {}
  }
  return D.defaultBlogCategories.map(M.mapBlogCategory).sort(bySort);
});

export const getBlogPosts = cache(async () => {
  const sb = getPublicClient();
  if (!sb) return [];
  try {
    const { data, error } = await sb
      .from("blog_posts")
      .select("*, blog_categories(id, name, slug)")
      .eq("status", "published")
      .order("published_at", { ascending: false });
    if (error) return [];
    return (data || []).map(M.mapBlogPost);
  } catch {
    return [];
  }
});

export const getBlogPostBySlug = cache(async (slug) => {
  const sb = getPublicClient();
  if (!sb) return null;
  try {
    const { data, error } = await sb
      .from("blog_posts")
      .select("*, blog_categories(id, name, slug)")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    if (error || !data) return null;
    return M.mapBlogPost(data);
  } catch {
    return null;
  }
});

export const getGalleryItems = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("gallery_items").select("*").eq("is_published", true).order("sort_order");
      if (!error) return (data || []).map(M.mapGalleryItem).sort(bySort);
    } catch {}
  }
  return D.defaultGalleryItems.map(M.mapGalleryItem).sort(bySort);
});

export const getSeoSetting = cache(async (pageKey) => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("seo_settings").select("*").eq("page_key", pageKey).maybeSingle();
      if (!error && data) return M.mapSeoSetting(data);
    } catch {}
  }
  const fallback = D.defaultSeoByKey[pageKey];
  return fallback ? M.mapSeoSetting(fallback) : null;
});

export const getSeoSettings = cache(async () => {
  const sb = getPublicClient();
  if (sb) {
    try {
      const { data, error } = await sb.from("seo_settings").select("*").order("page_key");
      if (!error) return (data || []).map(M.mapSeoSetting);
    } catch {}
  }
  return D.defaultSeoRows.map(M.mapSeoSetting);
});
