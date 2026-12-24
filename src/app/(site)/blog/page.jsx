import { BookOpen, ShieldCheck, Sparkles, Tag } from "lucide-react";
import InnerHero from "@/components/InnerHero";
import BlogList from "@/components/BlogList";
import BookCta from "@/components/BookCta";
import PageJsonLd from "@/components/PageJsonLd";
import { getBlogCategories, getBlogPosts, getHeroBanner, getSiteConfig } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const site = await getSiteConfig();
  return buildPageMetadata("blog", { site, path: "/blog" });
}

const trust = [
  { icon: Sparkles, lines: ["Practical", "AC Tips"] },
  { icon: ShieldCheck, lines: ["From Real", "Service Calls"] },
  { icon: Tag, lines: ["Simple", "Advice"] },
];

export default async function BlogPage() {
  const [site, banner, posts, categories] = await Promise.all([
    getSiteConfig(),
    getHeroBanner("blog"),
    getBlogPosts(),
    getBlogCategories(),
  ]);
  return (
    <>
      <PageJsonLd pageKey="blog" />
      <InnerHero
        site={site}
        crumb="Blog"
        badgeIcon={BookOpen}
        badge={banner?.badge || "AC Care Journal"}
        title={banner?.title || "Tips, Guides &"}
        highlight={banner?.highlight || "AC Know-How"}
        text={banner?.description || "Practical advice from our technicians on AC servicing, gas filling, repairs, installation and keeping your cooling bills in check."}
        image={banner?.image?.src || "/images/pages/sanitization.webp"}
        alt={banner?.image?.alt || "Samraj AC Service technician cleaning an AC unit"}
        bookLabel={banner?.primaryCtaLabel || "Book a Service"}
        trust={trust}
      />
      <BlogList posts={posts} categories={categories} />
      <BookCta />
    </>
  );
}
