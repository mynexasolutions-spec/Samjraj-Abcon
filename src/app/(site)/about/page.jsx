import Image from "next/image";
import Link from "next/link";
import { Award, Check, Clock, MessageSquareText, Phone, Tag, Zap } from "lucide-react";
import AboutHero from "@/components/AboutHero";
import AreasServices from "@/components/AreasServices";
import ProcessSteps from "@/components/ProcessSteps";
import Brands from "@/components/Brands";
import BookCta from "@/components/BookCta";
import SectionTitle from "@/components/ui/SectionTitle";
import PageJsonLd from "@/components/PageJsonLd";
import { icons } from "@/components/ui/Icons";
import {
  getAboutContent,
  getAboutValues,
  getAudienceCards,
  getBrands,
  getHomepageSections,
  getSiteConfig,
} from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";
import { getTelLink } from "@/lib/site-utils";

export async function generateMetadata() {
  const site = await getSiteConfig();
  return buildPageMetadata("about", { site, path: "/about" });
}

export default async function AboutPage() {
  const [site, about, values, audience, brands, { byKey }] = await Promise.all([
    getSiteConfig(),
    getAboutContent(),
    getAboutValues(),
    getAudienceCards(),
    getBrands(),
    getHomepageSections(),
  ]);
  const telLink = getTelLink(site);

  return (
    <>
      <PageJsonLd pageKey="about" />
      <AboutHero />

      <section className="mx-auto grid max-w-[1360px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:px-8">
        <div className="relative pb-6 pl-3 pt-3 sm:pl-4 sm:pt-4">
          <span aria-hidden="true" className="absolute left-0 top-0 h-[92%] w-[92%] rounded-[28px] bg-gradient-to-br from-brand-200 to-brand-100" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-25px_rgb(10_42_107/0.55)] ring-1 ring-brand-100">
            {about.storyImage?.src && (
              <Image
                src={about.storyImage.src}
                alt={about.storyImage.alt || "Samraj AC Service technician"}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                quality={90}
                className="object-cover"
              />
            )}
          </div>

          <div className="absolute bottom-0 left-0 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_36px_-14px_rgb(10_42_107/0.45)] ring-1 ring-brand-100 sm:left-1">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white">
              <Zap className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="font-heading text-sm font-extrabold leading-tight text-ink">
              Same-Day Service
              <br />
              <span className="font-semibold text-muted">Kurla West, Mumbai &amp; nearby</span>
            </p>
          </div>
          <div className="absolute right-3 top-7 hidden items-center gap-2 rounded-full bg-gradient-to-r from-brand-800 to-brand-600 px-4 py-2 text-sm font-extrabold text-white shadow-soft sm:flex">
            <Award className="h-5 w-5" aria-hidden="true" /> All Major Brands
          </div>
        </div>

        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-sm font-extrabold text-brand-900 ring-1 ring-brand-200">
            {about.storyEyebrow || "Our Story"}
          </p>
          <h2 className="mt-4 text-balance font-heading text-[1.9rem] font-black leading-[1.1] text-ink sm:text-[2.6rem]">
            {about.storyTitle} <span className="text-brand-600">{about.storyHighlight}</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{about.storyP1}</p>

          <ol className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Clock, title: "Reach on time" },
              { icon: MessageSquareText, title: "Explain clearly" },
              { icon: Tag, title: "Quote fairly" },
            ].map(({ icon: Icon, title }, i) => (
              <li key={title} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-50 to-white p-4 ring-1 ring-brand-100">
                <span className="absolute right-3 top-2 font-heading text-3xl font-black text-brand-100">{String(i + 1).padStart(2, "0")}</span>
                <Icon className="relative h-7 w-7 text-brand-600" aria-hidden="true" />
                <p className="relative mt-3 font-heading text-base font-extrabold text-ink">{title}</p>
              </li>
            ))}
          </ol>

          {about.storyP2 && <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{about.storyP2}</p>}
          {about.storyPromise && <p className="mt-2 text-base leading-relaxed text-muted sm:text-lg">{about.storyPromise}</p>}

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/services" className="shine inline-flex items-center rounded-full bg-gradient-to-r from-brand-700 to-brand-500 px-7 py-3 text-sm font-extrabold text-white shadow-[0_14px_30px_-10px_rgb(18_87_207/0.8)] transition hover:brightness-110">
              Explore Services
            </Link>
            <a href={telLink} className="inline-flex items-center gap-2 rounded-full border-2 border-brand-600 bg-white px-7 py-[10px] text-sm font-extrabold text-brand-950 transition hover:bg-brand-50">
              <Phone className="h-4 w-4 text-brand-600" fill="currentColor" aria-hidden="true" /> Call Now
            </a>
          </div>
        </div>
      </section>

      {values.length > 0 && (
        <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-brand-50/60 py-14 sm:py-20">
          <span aria-hidden="true" className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand-200/50 blur-3xl" />
          <span aria-hidden="true" className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />
          <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-brand-600">{about.valuesEyebrow || "Our Values"}</p>
              <h2 className="mt-2 font-heading text-[1.9rem] font-black text-ink sm:text-5xl">
                {about.valuesTitle || "What We"} <span className="text-brand-600">{about.valuesHighlight || "Stand For"}</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">{about.valuesSubtitle || "The reasons customers call us again."}</p>
            </div>

            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(({ id, icon, title, text }, i) => {
                const Icon = icons[icon] || icons.shield;
                return (
                  <li key={id || title} className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_18px_40px_-24px_rgb(10_42_107/0.4)] ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-24px_rgb(10_42_107/0.5)] hover:ring-brand-300">
                    <span className="pointer-events-none absolute right-4 top-4 font-heading text-5xl font-black leading-none text-brand-100 transition group-hover:text-brand-200">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-[0_12px_24px_-10px_rgb(13_71_176/0.8)] transition duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="relative mt-5 font-heading text-xl font-extrabold text-ink">{title}</h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-muted">{text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {audience.length > 0 && (
        <section className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionTitle title="Homes, Offices" highlight="& Shops" subtitle="One team for every kind of space." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {audience.map((card) => {
              const Icon = icons[card.icon] || icons.house;
              return (
                <article key={card.id} className="group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_20px_44px_-24px_rgb(10_42_107/0.45)] ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_56px_-24px_rgb(10_42_107/0.55)]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    {card.image?.src && (
                      <Image src={card.image.src} alt={card.image.alt || card.title} fill sizes="(max-width: 768px) 100vw, 620px" quality={90} className="object-cover transition duration-700 group-hover:scale-105" />
                    )}
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/55 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-extrabold text-brand-800 shadow-md">
                      <Icon className="h-5 w-5 text-brand-600" aria-hidden="true" /> {card.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="font-heading text-2xl font-black text-ink">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{card.text}</p>
                    <ul className="mt-5 space-y-2.5">
                      {card.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-sm font-semibold text-ink/90">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white">
                            <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden="true" />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <Link href={card.ctaHref || "/contact#book"} className="mt-7 inline-flex w-fit items-center rounded-full bg-brand-50 px-6 py-2.5 text-sm font-extrabold text-brand-700 ring-1 ring-brand-100 transition group-hover:bg-brand-700 group-hover:text-white group-hover:ring-brand-700">
                      {card.ctaLabel || "Book a Visit"}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      <AreasServices />
      <ProcessSteps />
      <Brands items={brands} section={byKey.brands} />
      <BookCta />
    </>
  );
}
