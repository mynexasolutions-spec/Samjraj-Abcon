import { getSiteConfig } from "@/lib/queries";
import { siteUrl } from "@/lib/seo";

export default async function robots() {
  const site = await getSiteConfig();
  const base = siteUrl(site);
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/"],
    },
    host: base,
    sitemap: `${base}/sitemap.xml`,
  };
}
