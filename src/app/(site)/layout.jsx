import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatButtons from "@/components/FloatButtons";
import { getServices, getSiteConfig } from "@/lib/queries";
import { businessJsonLd, jsonLdString, siteUrl } from "@/lib/seo";

export async function generateMetadata() {
  const site = await getSiteConfig();
  const url = siteUrl(site);
  return {
    metadataBase: new URL(url),
    title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.shortName}` },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.name }],
    category: "home services",
    openGraph: { siteName: site.name, locale: "en_IN", type: "website", url },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport = { themeColor: "#0d47b0" };

export default async function SiteLayout({ children }) {
  const [site, services] = await Promise.all([getSiteConfig(), getServices()]);
  const jsonLd = businessJsonLd(site, services);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <div
        aria-hidden="true"
        className="scroll-progress fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-brand-400 to-brand-800"
      />
      <Navbar site={site} services={services} />
      <main className="overflow-x-clip">{children}</main>
      <Footer site={site} services={services} />
      <FloatButtons site={site} />
    </>
  );
}
