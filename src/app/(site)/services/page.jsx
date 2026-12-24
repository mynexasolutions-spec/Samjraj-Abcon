import ServicesHero from "@/components/ServicesHero";
import Services from "@/components/Services";
import Symptoms from "@/components/Symptoms";
import ProcessSteps from "@/components/ProcessSteps";
import Brands from "@/components/Brands";
import BookCta from "@/components/BookCta";
import PageJsonLd from "@/components/PageJsonLd";
import { getBrands, getHomepageSections, getServices, getSiteConfig } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const site = await getSiteConfig();
  return buildPageMetadata("services", { site, path: "/services" });
}

export default async function ServicesPage() {
  const [site, services, brands, { byKey }] = await Promise.all([
    getSiteConfig(),
    getServices(),
    getBrands(),
    getHomepageSections(),
  ]);
  return (
    <>
      <PageJsonLd pageKey="services" />
      <ServicesHero site={site} />
      <Services services={services} heading={false} />
      <Symptoms />
      <ProcessSteps />
      <Brands items={brands} section={byKey.brands} />
      <BookCta />
    </>
  );
}
