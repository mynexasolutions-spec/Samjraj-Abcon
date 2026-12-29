import { Camera, ImageIcon, ShieldCheck, Sparkles, Tag } from "lucide-react";
import InnerHero from "@/components/InnerHero";
import GalleryGrid from "@/components/GalleryGrid";
import BookCta from "@/components/BookCta";
import PageJsonLd from "@/components/PageJsonLd";
import { getGalleryItems, getHeroBanner, getSiteConfig } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const site = await getSiteConfig();
  return buildPageMetadata("gallery", { site, path: "/gallery" });
}

const trust = [
  { icon: Sparkles, lines: ["Real Work", "Real Photos"] },
  { icon: ShieldCheck, lines: ["Verified", "Technicians"] },
  { icon: Tag, lines: ["Honest", "Pricing"] },
];

export default async function GalleryPage() {
  const [site, banner, items] = await Promise.all([getSiteConfig(), getHeroBanner("gallery"), getGalleryItems()]);
  return (
    <>
      <PageJsonLd pageKey="gallery" />
      <InnerHero
        site={site}
        crumb="Gallery"
        badgeIcon={Camera}
        badge={banner?.badge || "Our Work"}
        title={banner?.title || "AC Service"}
        highlight={banner?.highlight || "Gallery"}
        text={banner?.description || "Photos and videos from real service visits — jet cleaning, gas filling, PCB repair, installation and AMC across Kurla West, Mumbai and nearby areas."}
        image={banner?.image?.src || "/images/pages/jet-cleaning-setup.webp"}
        alt={banner?.image?.alt || "Samraj AC Service technician doing AC jet cleaning"}
        bookLabel={banner?.primaryCtaLabel || "Book a Visit"}
        trust={trust}
      />

      <div className="mx-auto max-w-[1360px] px-4 pt-10 text-center sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-700 ring-1 ring-brand-100">
          <ImageIcon className="h-4 w-4" aria-hidden="true" /> {items.length} moments from the field
        </p>
        <h2 className="mt-3 font-heading text-[1.75rem] font-black text-ink sm:text-4xl">
          See the <span className="text-brand-600">Samraj difference</span>
        </h2>
      </div>

      <GalleryGrid items={items} />
      <BookCta />
    </>
  );
}
