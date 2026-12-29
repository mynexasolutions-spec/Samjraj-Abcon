// Convert database rows into the view shapes used by public components.

export function mapSettings(row, socialRows = []) {
  if (!row) return null;
  return {
    name: row.business_name,
    shortName: row.short_name || row.business_name,
    tagline: row.tagline || "",
    description: row.description || "",
    phone: row.phone || "",
    phone2: row.phone2 || "",
    whatsapp: row.whatsapp || "",
    email: row.email || "",
    googleUrl: row.google_url || "",
    facebookUrl: row.facebook_url || "",
    instagramUrl: row.instagram_url || "",
    youtubeUrl: row.youtube_url || "",
    url: (row.website_url || "").replace(/\/$/, ""),
    logo: { src: row.logo_url || "/images/logo-v5.webp", alt: row.logo_alt || row.business_name },
    address: {
      street: row.address_street || "",
      area: row.address_area || "",
      city: row.address_city || "",
      state: row.address_state || "",
      pincode: row.address_pincode || "",
    },
    nearbyAreas: Array.isArray(row.nearby_areas) ? row.nearby_areas : [],
    localityGroups: Array.isArray(row.locality_groups) ? row.locality_groups : [],
    messages: row.whatsapp_messages || {},
    footer: {
      copyright: row.footer_copyright || row.business_name,
      disclaimer: row.footer_disclaimer || "",
      tagline: row.footer_tagline || row.tagline || "",
    },
    socials: (socialRows || [])
      .filter((s) => s.is_active !== false)
      .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
      .map((s) => ({ id: s.id, platform: s.platform, label: s.label || s.platform, url: s.url, icon: s.icon || s.platform })),
  };
}

export const mapFaq = (r) => ({
  id: r.id,
  serviceId: r.service_id ?? null,
  category: r.category || "General",
  categoryOrder: r.category_order ?? 0,
  q: r.question_hi || r.question_en || "",
  a: r.answer_hi || r.answer_en || "",
  qEn: r.question_en || r.question_hi || "",
  aEn: r.answer_en || r.answer_hi || "",
  sortOrder: r.sort_order ?? 0,
  isPublished: r.is_published !== false,
});

export const mapService = (r, faqRows = []) => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  icon: r.icon || "tools",
  short: r.short || "",
  tagline: r.tagline || "",
  intro: r.intro || "",
  cardImage: {
    src: r.card_image_url || "",
    alt: r.card_image_alt || r.title,
    cutout: Boolean(r.card_cutout),
    iconInImage: Boolean(r.card_icon_in_image),
  },
  serviceAreaText: r.service_area_text || "Kurla West, Mumbai & nearby",
  heroImage: { src: r.hero_image_url || r.card_image_url || "", alt: r.hero_image_alt || r.title },
  heroAspect: r.hero_aspect || "aspect-[4/3]",
  heroPosition: r.hero_position || "object-center",
  includes: Array.isArray(r.includes) ? r.includes : [],
  signs: Array.isArray(r.signs) ? r.signs : [],
  faqs: faqRows.map(mapFaq),
  isPublished: r.is_published !== false,
  sortOrder: r.sort_order ?? 0,
  seo: {
    title: r.seo_title || "",
    description: r.seo_description || "",
    keywords: Array.isArray(r.seo_keywords) ? r.seo_keywords : [],
    ogImage: r.seo_og_image_url || "",
    noindex: Boolean(r.seo_noindex),
  },
});

export const mapBrand = (r) => ({
  id: r.id,
  name: r.name,
  logo: { src: r.logo_url || "", alt: r.logo_alt || `${r.name} AC` },
  heightClass: r.height_class || "h-8",
  sortOrder: r.sort_order ?? 0,
  isActive: r.is_active !== false,
});

export const mapHighlight = (r) => ({
  id: r.id, icon: r.icon || "zap", title: r.title, text: r.text || "",
  sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false,
});

export const mapReason = (r) => ({ id: r.id, text: r.text, sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false });

export const mapAmcPlan = (r) => ({
  id: r.id, name: r.name, forWhom: r.for_whom || "", visits: r.visits || "",
  features: Array.isArray(r.features) ? r.features : [], popular: Boolean(r.is_popular),
  sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false,
});

export const mapAmcBenefit = (r) => ({
  id: r.id, icon: r.icon || "snow", title: r.title, text: r.text || "",
  sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false,
});

export const mapAmcPerk = (r) => ({
  id: r.id, icon: r.icon || "gear", label: [r.label_1, r.label_2 || ""].filter(Boolean),
  sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false,
});

export const mapAboutContent = (r) => ({
  storyEyebrow: r.story_eyebrow || "Our Story",
  storyTitle: r.story_title || "",
  storyHighlight: r.story_highlight || "",
  storyP1: r.story_p1 || "",
  storyP2: r.story_p2 || "",
  storyPromise: r.story_promise || "",
  storyImage: { src: r.story_image_url || "", alt: r.story_image_alt || "Samraj AC Service" },
  valuesEyebrow: r.values_eyebrow || "",
  valuesTitle: r.values_title || "",
  valuesHighlight: r.values_highlight || "",
  valuesSubtitle: r.values_subtitle || "",
  areasTitle: r.areas_title || "",
  areasHighlight: r.areas_highlight || "",
  areasSubtitle: r.areas_subtitle || "",
  areasIntro1: r.areas_intro_1 || "",
  areasIntro2: r.areas_intro_2 || "",
});

export const mapAboutValue = (r) => ({
  id: r.id, icon: r.icon || "shield", title: r.title, text: r.text || "",
  sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false,
});

export const mapAudienceCard = (r) => ({
  id: r.id, tag: r.tag, icon: r.icon || "house", title: r.title, text: r.text || "",
  points: Array.isArray(r.points) ? r.points : [],
  ctaLabel: r.cta_label || "", ctaHref: r.cta_href || "/contact#book",
  image: { src: r.image_url || "", alt: r.image_alt || r.title },
  sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false,
});

export const mapSection = (r) => ({
  id: r.id, key: r.section_key, label: r.label, visible: r.is_visible !== false,
  eyebrow: r.eyebrow || "", title: r.title || "", highlight: r.highlight || "",
  subtitle: r.subtitle || "", sortOrder: r.sort_order ?? 0,
});

export const mapHeroBanner = (r) => ({
  id: r.id, placement: r.placement, badge: r.badge || "", badgeIcon: r.badge_icon || "",
  title: r.title || "", highlight: r.highlight || "", description: r.description || r.subtitle || "",
  image: { src: r.image_url || "", alt: r.image_alt || r.title || "" },
  mobileImage: { src: r.mobile_image_url || "", alt: r.mobile_image_alt || r.image_alt || r.title || "" },
  primaryCtaLabel: r.primary_cta_label || "", primaryCtaHref: r.primary_cta_href || "",
  secondaryCtaLabel: r.secondary_cta_label || "", secondaryCtaHref: r.secondary_cta_href || "",
  sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false,
});

export const mapProcessStep = (r) => ({
  id: r.id, title: r.title, text: r.text || "",
  image: { src: r.image_url || "", alt: r.image_alt || r.title },
  sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false,
});

export const mapSymptom = (r, serviceSlug = "") => ({
  id: r.id, title: r.title, text: r.text || "",
  image: { src: r.image_url || "", alt: r.image_alt || r.title },
  serviceId: r.service_id ?? null, slug: serviceSlug,
  sortOrder: r.sort_order ?? 0, isActive: r.is_active !== false,
});

export const mapTestimonial = (r) => ({
  id: r.id, name: r.name, location: r.location || "", rating: r.rating ?? 5, text: r.text,
  image: { src: r.image_url || "", alt: r.name },
  isPublished: r.is_published === true, sortOrder: r.sort_order ?? 0,
});

export const mapBlogCategory = (r) => ({
  id: r.id, name: r.name, slug: r.slug, description: r.description || "", sortOrder: r.sort_order ?? 0,
});

const htmlToText = (html = "") => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export function mapBlogPost(r) {
  const category = r.blog_categories
    ? { id: r.blog_categories.id, name: r.blog_categories.name, slug: r.blog_categories.slug }
    : null;
  const words = htmlToText(r.content_html).split(" ").filter(Boolean).length;
  return {
    id: r.id,
    title: r.title,
    slug: r.slug,
    excerpt: r.excerpt || "",
    contentHtml: r.content_html || "",
    coverImage: { src: r.cover_image_url || "", alt: r.cover_image_alt || r.title },
    category,
    tags: Array.isArray(r.tags) ? r.tags : [],
    status: r.status,
    publishedAt: r.published_at || null,
    authorName: r.author_name || "",
    readingMinutes: r.reading_minutes || Math.max(1, Math.ceil(words / 200)),
    seo: {
      title: r.seo_title || "",
      description: r.seo_description || "",
      keywords: Array.isArray(r.seo_keywords) ? r.seo_keywords : [],
      ogImage: r.seo_og_image_url || "",
      noindex: Boolean(r.seo_noindex),
    },
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

export const mapGalleryItem = (r) => ({
  id: r.id, title: r.title, description: r.description || "", mediaType: r.media_type,
  url: r.url, fileId: r.file_id || null, thumbnailUrl: r.thumbnail_url || null,
  thumbnailFileId: r.thumbnail_file_id || null, altText: r.alt_text || r.title,
  width: r.width || null, height: r.height || null, duration: r.duration || null,
  category: r.category || "", sortOrder: r.sort_order ?? 0, isPublished: r.is_published !== false,
});

export const mapSeoSetting = (r) => ({
  id: r.id,
  pageKey: r.page_key,
  pageLabel: r.page_label,
  path: r.path || "/",
  metaTitle: r.meta_title || "",
  metaDescription: r.meta_description || "",
  keywords: Array.isArray(r.keywords) ? r.keywords : [],
  canonicalUrl: r.canonical_url || "",
  titleAbsolute: Boolean(r.title_absolute),
  ogTitle: r.og_title || "",
  ogDescription: r.og_description || "",
  ogImageUrl: r.og_image_url || "",
  ogImageAlt: r.og_image_alt || "",
  robotsIndex: r.robots_index !== false,
  robotsFollow: r.robots_follow !== false,
  structuredData: r.structured_data || null,
});
