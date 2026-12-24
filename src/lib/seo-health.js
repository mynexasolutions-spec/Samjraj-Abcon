export const DEFAULT_SITE_URL = "https://www.samrajacservice.com";
export const DEFAULT_SITE_NAME = "Samraj AC Service";
export const DEFAULT_OG_IMAGE = "/opengraph-image.jpg";

export const SEO_PREVIEW_ENTITY_KEYS = ["seo-settings", "services", "blog-posts"];

export const SEO_FIELD_GUIDES = {
  meta_title: { min: 30, max: 60, hardMax: 70, label: "meta title" },
  seo_title: { min: 30, max: 60, hardMax: 70, label: "SEO title" },
  og_title: { min: 30, max: 60, hardMax: 70, label: "social title" },
  meta_description: { min: 70, max: 160, hardMax: 180, label: "meta description" },
  seo_description: { min: 70, max: 160, hardMax: 180, label: "SEO description" },
  og_description: { min: 70, max: 160, hardMax: 180, label: "social description" },
};

const charLength = (value) => Array.from(String(value || "")).length;

const cleanText = (value) =>
  String(value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const rawString = (value) => (typeof value === "string" ? value.trim() : value == null ? "" : String(value).trim());

const truthy = (value, fallback = true) => {
  if (value === undefined || value === null || value === "") return fallback;
  return !(value === false || value === "false" || value === 0 || value === "0" || value === "off");
};

const toKeywordList = (value) => {
  if (Array.isArray(value)) return value.map(cleanText).filter(Boolean);
  return String(value || "")
    .split(/[,\n]/)
    .map(cleanText)
    .filter(Boolean);
};

const normalizePath = (value) => {
  const path = rawString(value) || "/";
  if (/^https?:\/\//i.test(path)) {
    try {
      const url = new URL(path);
      return `${url.pathname || "/"}${url.search}${url.hash}`;
    } catch {
      return path;
    }
  }
  return path.startsWith("/") ? path : `/${path}`;
};

const absoluteUrl = (value) => {
  const raw = rawString(value);
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.startsWith("//")) return `https:${raw}`;
  return `${DEFAULT_SITE_URL}${raw.startsWith("/") ? raw : `/${raw}`}`;
};

const displayUrl = (value) => {
  const url = absoluteUrl(value) || `${DEFAULT_SITE_URL}/`;
  return url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
};

export function getSeoCounter(fieldName, value) {
  const guide = SEO_FIELD_GUIDES[fieldName];
  if (!guide) return null;
  const length = charLength(cleanText(value));
  let status = "empty";
  if (length > 0) {
    if (length >= guide.min && length <= guide.max) status = "good";
    else if (length <= guide.hardMax) status = "warn";
    else status = "bad";
  }
  return { ...guide, length, status };
}

export function normalizeStructuredData(value) {
  let parsed = value;
  if (typeof parsed === "string") {
    const text = parsed.trim();
    if (!text) return { ok: true, nodes: [], error: null };
    if (text.length > 50000) return { ok: false, nodes: [], error: "Structured data is too large (50,000 characters max)." };
    try {
      parsed = JSON.parse(text);
    } catch {
      return { ok: false, nodes: [], error: "Invalid JSON. Check commas, quotes and brackets." };
    }
  }
  if (parsed === undefined || parsed === null || parsed === "") return { ok: true, nodes: [], error: null };
  if (typeof parsed !== "object") {
    return { ok: false, nodes: [], error: "Structured data must be a JSON object or array." };
  }

  const source = Array.isArray(parsed) ? parsed : [parsed];
  if (source.length > 20) return { ok: false, nodes: [], error: "Use 20 structured data items or fewer." };

  const nodes = [];
  for (let i = 0; i < source.length; i += 1) {
    const item = source[i];
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return { ok: false, nodes: [], error: `Item ${i + 1} must be a JSON object.` };
    }
    if (!item["@type"] && !item["@graph"]) {
      return { ok: false, nodes: [], error: `Item ${i + 1} needs an "@type" or "@graph" property.` };
    }
    const node = { ...item };
    if (!node["@context"]) node["@context"] = "https://schema.org";
    nodes.push(node);
  }
  return { ok: true, nodes, error: null };
}

export function getSeoPreviewContext(entityKey, values = {}, options = {}) {
  const siteName = options.siteName || DEFAULT_SITE_NAME;

  if (entityKey === "seo-settings") {
    const path = normalizePath(values.path || values.canonical_url || "/");
    const canonicalValue = rawString(values.canonical_url) || path;
    const title = cleanText(values.meta_title);
    const description = cleanText(values.meta_description);
    const ogTitle = cleanText(values.og_title);
    const ogDescription = cleanText(values.og_description);
    const ogImage = rawString(values.og_image_url) || DEFAULT_OG_IMAGE;
    const titleAbsolute = truthy(values.title_absolute, false);
    const structured = normalizeStructuredData(values.structured_data);
    return {
      entityKey,
      path,
      canonicalUrl: absoluteUrl(canonicalValue),
      displayUrl: displayUrl(canonicalValue),
      title,
      fullTitle: title ? (titleAbsolute ? title : `${title} | ${siteName}`) : siteName,
      description,
      previewTitle: title || "Untitled page",
      previewDescription:
        description || "Add a meta description to control how this page appears in search results.",
      keywords: toKeywordList(values.keywords),
      ogTitle: ogTitle || title,
      ogDescription: ogDescription || description,
      ogImage,
      ogImageUrl: absoluteUrl(ogImage),
      ogImageAlt: cleanText(values.og_image_alt) || siteName,
      indexable: truthy(values.robots_index, true),
      follow: truthy(values.robots_follow, true),
      titleAbsolute,
      structuredDataMode: "custom",
      structured: structured,
      hasCustomImage: Boolean(rawString(values.og_image_url)),
    };
  }

  if (entityKey === "services") {
    const slug = rawString(values.slug);
    const path = slug ? `/services/${slug}` : "/services";
    const title = cleanText(values.seo_title) || cleanText(values.title);
    const description =
      cleanText(values.seo_description) || cleanText(values.short) || cleanText(values.tagline);
    const ownImage = rawString(values.seo_og_image_url);
    const fallbackImage = rawString(values.hero_image_url) || rawString(values.card_image_url);
    const ogImage = ownImage || fallbackImage || DEFAULT_OG_IMAGE;
    return {
      entityKey,
      path,
      hasSlug: Boolean(slug),
      canonicalUrl: absoluteUrl(path),
      displayUrl: displayUrl(path),
      title,
      fullTitle: title ? `${title} | ${siteName}` : siteName,
      description,
      previewTitle: title || "Untitled service",
      previewDescription:
        description || "Add a short description or SEO description to improve this service page.",
      keywords: toKeywordList(values.seo_keywords),
      ogTitle: title,
      ogDescription: description,
      ogImage,
      ogImageUrl: absoluteUrl(ogImage),
      ogImageAlt: cleanText(values.og_image_alt) || cleanText(values.title) || siteName,
      indexable: !truthy(values.seo_noindex, false),
      follow: true,
      titleAbsolute: false,
      structuredDataMode: "service",
      structured: { ok: true, nodes: [], error: null },
      hasCustomImage: Boolean(ownImage || fallbackImage),
      usesHeroImageFallback: !ownImage && Boolean(fallbackImage),
    };
  }

  if (entityKey === "blog-posts") {
    const slug = rawString(values.slug);
    const path = slug ? `/blog/${slug}` : "/blog";
    const title = cleanText(values.seo_title) || cleanText(values.title);
    const description = cleanText(values.seo_description) || cleanText(values.excerpt);
    const ownImage = rawString(values.seo_og_image_url);
    const fallbackImage = rawString(values.cover_image_url);
    const ogImage = ownImage || fallbackImage || DEFAULT_OG_IMAGE;
    return {
      entityKey,
      path,
      hasSlug: Boolean(slug),
      canonicalUrl: absoluteUrl(path),
      displayUrl: displayUrl(path),
      title,
      fullTitle: title ? `${title} | ${siteName}` : siteName,
      description,
      previewTitle: title || "Untitled post",
      previewDescription:
        description || "Add an excerpt or SEO description to improve this article preview.",
      keywords: toKeywordList(values.seo_keywords || values.tags),
      ogTitle: title,
      ogDescription: description,
      ogImage,
      ogImageUrl: absoluteUrl(ogImage),
      ogImageAlt: cleanText(values.cover_image_alt) || cleanText(values.title) || siteName,
      indexable: !truthy(values.seo_noindex, false),
      follow: true,
      titleAbsolute: false,
      structuredDataMode: "blog",
      structured: { ok: true, nodes: [], error: null },
      hasCustomImage: Boolean(ownImage || fallbackImage),
      usesHeroImageFallback: !ownImage && Boolean(fallbackImage),
    };
  }

  return null;
}

const clampPreview = (value, max) => {
  const text = typeof value === "string" ? value : "";
  return text.length > max ? `${text.slice(0, Math.max(0, max - 1)).trimEnd()}…` : text;
};

export function analyzeSeo(entityKey, values = {}, options = {}) {
  const context = getSeoPreviewContext(entityKey, values, options);
  if (!context) return null;

  const checks = [];
  const add = (id, label, status, score, max, message, hint = "") => {
    checks.push({ id, label, status, score, max, message, hint });
  };

  const titleLength = charLength(context.previewTitle);
  if (!context.title) {
    add("title", "Page title", "fail", 0, 20, "Add a page title so Google and social cards have a headline.");
  } else if (titleLength >= 30 && titleLength <= 60) {
    add("title", "Page title", "pass", 20, 20, `${titleLength} characters — ideal length.`);
  } else if (titleLength <= 70) {
    add(
      "title",
      "Page title",
      "warn",
      13,
      20,
      `${titleLength} characters. Aim for 30–60 characters so the title is not cut off.`,
    );
  } else {
    add("title", "Page title", "warn", 7, 20, `${titleLength} characters. Long titles are truncated in search results.`);
  }

  const descriptionLength = charLength(context.previewDescription);
  if (!context.description) {
    add("description", "Meta description", "fail", 0, 20, "Add a meta description that explains what visitors will find.");
  } else if (descriptionLength >= 70 && descriptionLength <= 160) {
    add("description", "Meta description", "pass", 20, 20, `${descriptionLength} characters — ideal length.`);
  } else if (descriptionLength <= 180) {
    add(
      "description",
      "Meta description",
      "warn",
      13,
      20,
      `${descriptionLength} characters. Aim for 70–160 characters for a complete search snippet.`,
    );
  } else {
    add(
      "description",
      "Meta description",
      "warn",
      6,
      20,
      `${descriptionLength} characters. Snippets longer than 180 characters are usually cut off.`,
    );
  }

  const keywordCount = context.keywords.length;
  if (keywordCount >= 2 && keywordCount <= 12) {
    add("keywords", "Keywords", "pass", 10, 10, `${keywordCount} keywords added.`);
  } else if (keywordCount === 1) {
    add("keywords", "Keywords", "warn", 6, 10, "Add 2–12 relevant keywords or phrases.");
  } else {
    add("keywords", "Keywords", "warn", 3, 10, "Add a few keywords to clarify the page topic.");
  }

  const hasOgTitle = Boolean(cleanText(values.og_title));
  const hasOgDescription = Boolean(cleanText(values.og_description));
  if (entityKey === "seo-settings") {
    if (hasOgTitle && hasOgDescription) {
      add("social", "Social title & description", "pass", 12, 12, "Custom social preview text is set.");
    } else if (hasOgTitle || hasOgDescription) {
      add("social", "Social title & description", "warn", 7, 12, "Add both a social title and social description for full control.");
    } else if (context.title && context.description) {
      add("social", "Social title & description", "warn", 4, 12, "Social previews inherit the title and description. Add dedicated copy for better sharing.");
    } else {
      add("social", "Social title & description", "fail", 0, 12, "Add social preview title and description text.");
    }
  } else if (context.title && context.description) {
    add("social", "Social title & description", "pass", 12, 12, "Social previews use the SEO title and description.");
  } else {
    add("social", "Social title & description", "warn", 5, 12, "Complete the SEO title and description for stronger social previews.");
  }

  if (context.hasCustomImage) {
    const viaFallback = context.usesHeroImageFallback ? " (using the content image as fallback)" : "";
    add("image", "Social share image", "pass", 15, 15, `Share image is set${viaFallback}.`);
  } else {
    add("image", "Social share image", "warn", 9, 15, "Using the default site image. Upload a page-specific image for better sharing.");
  }

  if (!context.indexable) {
    add("indexing", "Search indexing", "warn", 4, 10, "Noindex is enabled. This page will stay out of search results.");
  } else if (entityKey !== "seo-settings" && context.hasSlug === false) {
    add("indexing", "Search indexing", "warn", 7, 10, "Add a URL slug to give this page a clean canonical path.");
  } else {
    add("indexing", "Search indexing", "pass", 10, 10, "Page is indexable with a canonical path.");
  }

  if (context.structuredDataMode === "custom") {
    if (!context.structured.ok) {
      add("structured", "Structured data", "fail", 0, 13, context.structured.error || "Structured data is invalid JSON.");
    } else if (context.structured.nodes.length === 0) {
      add("structured", "Structured data", "warn", 6, 13, "No custom schema added. Site-wide business schema still applies.");
    } else {
      add("structured", "Structured data", "pass", 13, 13, `${context.structured.nodes.length} JSON-LD ${context.structured.nodes.length === 1 ? "block" : "blocks"} ready.`);
    }
  } else {
    const type = context.structuredDataMode === "service" ? "Service" : "BlogPosting";
    add("structured", "Structured data", "pass", 13, 13, `${type} and breadcrumb schema are generated automatically.`);
  }

  const score = Math.min(100, Math.max(0, Math.round(checks.reduce((sum, check) => sum + check.score, 0))));
  const status = score >= 85 ? "good" : score >= 60 ? "warning" : "poor";
  const statusLabel = status === "good" ? "Strong" : status === "warning" ? "Needs attention" : "Poor";
  const issues = checks.filter((check) => check.status !== "pass").map((check) => ({ id: check.id, status: check.status, message: check.message }));

  return {
    entityKey,
    score,
    status,
    statusLabel,
    checks,
    issues,
    context,
    googleTitle: clampPreview(context.fullTitle, 64),
    googleDescription: clampPreview(context.previewDescription, 165),
    socialTitle: clampPreview(context.ogTitle || context.title || context.previewTitle, 70),
    socialDescription: clampPreview(context.ogDescription || context.description || context.previewDescription, 140),
  };
}
