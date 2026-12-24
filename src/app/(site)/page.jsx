import Hero from "@/components/Hero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Highlights from "@/components/Highlights";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import AmcBanner from "@/components/AmcBanner";
import Faqs from "@/components/Faqs";
import BookCta from "@/components/BookCta";
import Contact from "@/components/Contact";
import PageJsonLd from "@/components/PageJsonLd";
import {
  getAmcPerks,
  getBrands,
  getFaqs,
  getHeroBanner,
  getHighlights,
  getHomepageSections,
  getReasons,
  getServices,
  getSiteConfig,
  getTestimonials,
} from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const site = await getSiteConfig();
  return buildPageMetadata("home", { site, path: "/" });
}

export default async function Home() {
  const [site, banner, { byKey }, highlights, services, brands, reasons, perks, allFaqs, testimonials] = await Promise.all([
    getSiteConfig(),
    getHeroBanner("home"),
    getHomepageSections(),
    getHighlights(),
    getServices(),
    getBrands(),
    getReasons(),
    getAmcPerks(),
    getFaqs(),
    getTestimonials(),
  ]);
  const homeFaqs = allFaqs.filter((f) => !f.serviceId && f.category === "General");
  const visible = (key) => byKey[key]?.visible !== false;

  return (
    <>
      <PageJsonLd pageKey="home" />
      <ScrollReveal />
      {visible("hero") && (
        <div className="flex flex-col max-lg:min-h-[calc(100svh-69px)] max-lg:bg-gradient-to-b max-lg:from-white max-lg:via-[#e3f0fd] max-lg:to-[#d4e8fd]">
          <Hero banner={banner} site={site} />
          {visible("highlights") && <Highlights items={highlights} />}
        </div>
      )}
      {visible("services") && (
        <Services
          services={services}
          eyebrow={byKey.services?.eyebrow}
          title={byKey.services?.title || "Our AC"}
          highlight={byKey.services?.highlight || "Services"}
          subtitle={byKey.services?.subtitle}
        />
      )}
      {visible("brands") && <Brands items={brands} section={byKey.brands} />}
      {visible("why_choose") && <WhyChoose reasons={reasons} section={byKey.why_choose} />}
      {visible("testimonials") && <Testimonials items={testimonials} section={byKey.testimonials} />}
      {visible("amc_banner") && <AmcBanner perks={perks} section={byKey.amc_banner} site={site} />}
      {visible("faqs") && (
        <Faqs
          items={homeFaqs}
          title={byKey.faqs?.title || "Frequently Asked"}
          highlight={byKey.faqs?.highlight || "Questions"}
          subtitle={byKey.faqs?.subtitle}
        />
      )}
      {visible("book_cta") && <BookCta />}
      {visible("contact") && <Contact section={byKey.contact} />}
    </>
  );
}
