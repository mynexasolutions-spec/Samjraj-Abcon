import { getSeoSetting } from "./queries";

const DEFAULT_URL = "https://www.samrajacservice.com";

export const siteUrl = (site) => (site?.url || DEFAULT_URL).replace(/\/$/, "");

export const absoluteUrl = (site, value = "/") => {
  if (!value) return siteUrl(site);
  if (/^https?:\/\//i.test(value)) return value;
  return `${siteUrl(site)}${value.startsWith("/") ? value : `/${value}`}`;
};

export async function buildPageMetadata(pageKey, { site, path = "/", type = "website", fallback = {} } = {}) {
  const seo = await getSeoSetting(pageKey);
  const title = seo?.metaTitle || fallback.title || site.name;
  const description = seo?.metaDescription || fallback.description || site.description;
  const keywords = seo?.keywords?.length ? seo.keywords : fallback.keywords || [];
  const canonical = absoluteUrl(site, seo?.canonicalUrl || path);
  const ogImage = absoluteUrl(site, seo?.ogImageUrl || "/opengraph-image.jpg");
  const index = seo ? seo.robotsIndex : true;
  const follow = seo ? seo.robotsFollow : true;

  const metadata = {
    title: seo?.titleAbsolute ? { absolute: title } : title,
    description,
    ...(keywords.length ? { keywords } : {}),
    alternates: { canonical },
    robots: { index, follow },
    openGraph: {
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      url: canonical,
      siteName: site.name,
      locale: "en_IN",
      type,
      images: [{ url: ogImage, alt: seo?.ogImageAlt || site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      images: [ogImage],
    },
  };
  return metadata;
}

export function buildServiceMetadata(service, site) {
  const title = service.seo?.title || `${service.title} in Bandra West, Mumbai`;
  const description =
    service.seo?.description ||
    `${service.tagline} Same-day service for all brands in Bandra, Khar & Mahim. Call ${site.phone}.`;
  const keywords = service.seo?.keywords?.length
    ? service.seo.keywords
    : [service.title, `${service.title} Bandra West`, `${service.title} Mumbai`, "Samraj AC Service"];
  const path = `/services/${service.slug}`;
  const canonical = absoluteUrl(site, path);
  const image = absoluteUrl(site, service.seo?.ogImage || service.heroImage?.src || "/opengraph-image.jpg");
  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    robots: { index: !service.seo?.noindex, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: image, alt: `${service.title} – ${site.name}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function buildBlogMetadata(post, site) {
  const title = post.seo?.title || post.title;
  const description = post.seo?.description || post.excerpt || site.description;
  const keywords = post.seo?.keywords?.length ? post.seo.keywords : post.tags || [];
  const path = `/blog/${post.slug}`;
  const canonical = absoluteUrl(site, path);
  const image = absoluteUrl(site, post.seo?.ogImage || post.coverImage?.src || "/opengraph-image.jpg");
  return {
    title,
    description,
    ...(keywords.length ? { keywords } : {}),
    alternates: { canonical },
    robots: { index: !post.seo?.noindex, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.name,
      locale: "en_IN",
      type: "article",
      publishedTime: post.publishedAt || undefined,
      authors: post.authorName ? [post.authorName] : undefined,
      images: [{ url: image, alt: post.coverImage?.alt || post.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const jsonLdString = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");

export function businessJsonLd(site, services = []) {
  const url = siteUrl(site);
  const localities = site.localityGroups?.flatMap((g) => g.places || []) || [];
  const sameAs = [site.googleUrl, site.facebookUrl, site.instagramUrl, site.youtubeUrl, ...(site.socials || []).map((s) => s.url)].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${url}/#business`,
    name: site.name,
    description: site.description,
    telephone: [site.phone, site.phone2].filter(Boolean).map((p) => `+91${p}`),
    email: site.email,
    url,
    image: `${url}/opengraph-image.jpg`,
    logo: absoluteUrl(site, site.logo?.src || "/images/logo-v5.webp"),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address?.street,
      addressLocality: `${site.address?.area}, ${site.address?.city}`,
      addressRegion: site.address?.state,
      postalCode: site.address?.pincode,
      addressCountry: "IN",
    },
    areaServed: localities.map((a) => ({ "@type": "Place", name: `${a}, Mumbai` })),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${site.address?.street || ""}, ${site.address?.area || ""}, ${site.address?.city || ""} ${site.address?.pincode || ""}`,
    )}`,
    sameAs: [...new Set(sameAs)],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "AC Services",
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
    },
  };
}

export function serviceJsonLd(service, site) {
  const url = siteUrl(site);
  const localities = site.localityGroups?.flatMap((g) => g.places || []) || [];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.intro,
        areaServed: localities.map((a) => ({ "@type": "Place", name: `${a}, Mumbai` })),
        provider: {
          "@type": "HVACBusiness",
          "@id": `${url}/#business`,
          name: site.name,
          telephone: `+91${site.phone}`,
          url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", "/"],
          ["Services", "/services"],
          [service.title, `/services/${service.slug}`],
        ].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${url}${path}` })),
      },
    ],
  };
}

export function faqJsonLd(groups) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      (g.items || []).map((f) => ({
        "@type": "Question",
        name: f.qEn || f.q,
        acceptedAnswer: { "@type": "Answer", text: f.aEn || f.a },
      })),
    ),
  };
}

export function blogPostingJsonLd(post, site) {
  const url = siteUrl(site);
  const postUrl = `${url}/blog/${post.slug}`;
  const image = absoluteUrl(site, post.coverImage?.src || "/opengraph-image.jpg");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: [image],
        datePublished: post.publishedAt || post.createdAt,
        dateModified: post.updatedAt || post.publishedAt || post.createdAt,
        author: { "@type": post.authorName ? "Person" : "Organization", name: post.authorName || site.name },
        publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl(site, site.logo?.src) } },
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        keywords: (post.tags || []).join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", "/"],
          ["Blog", "/blog"],
          [post.title, `/blog/${post.slug}`],
        ].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${url}${path}` })),
      },
    ],
  };
}
