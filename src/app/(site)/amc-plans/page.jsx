import Image from "next/image";
import { CalendarDays, Check, Crown, Phone, Tag, ShieldCheck, Wrench } from "lucide-react";
import InnerHero from "@/components/InnerHero";
import BookCta from "@/components/BookCta";
import { FaqList } from "@/components/Faqs";
import FaqLangToggle from "@/components/ui/FaqLangToggle";
import SectionTitle from "@/components/ui/SectionTitle";
import PageJsonLd from "@/components/PageJsonLd";
import { icons, WhatsAppIcon } from "@/components/ui/Icons";
import { getAmcBenefits, getAmcPlans, getFaqs, getHeroBanner, getSiteConfig } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";
import { getMessage, getTelLink, getWhatsappLink } from "@/lib/site-utils";

export async function generateMetadata() {
  const site = await getSiteConfig();
  return buildPageMetadata("amc-plans", { site, path: "/amc-plans" });
}

const trust = [
  { icon: ShieldCheck, lines: ["Regular", "Servicing"] },
  { icon: Wrench, lines: ["Priority", "Support"] },
  { icon: Tag, lines: ["Cost", "Effective"] },
  { icon: CalendarDays, lines: ["Year-round", "Care"] },
];

const benefitStyles = [
  { card: "from-sky-50 to-white", tile: "bg-sky-100", icon: "text-sky-600" },
  { card: "from-orange-50 to-white", tile: "bg-orange-100", icon: "text-orange-500" },
  { card: "from-emerald-50 to-white", tile: "bg-emerald-100", icon: "text-emerald-600" },
  { card: "from-violet-50 to-white", tile: "bg-violet-100", icon: "text-violet-600" },
];

export default async function AmcPage() {
  const [site, banner, plans, benefits, allFaqs] = await Promise.all([
    getSiteConfig(),
    getHeroBanner("amc-plans"),
    getAmcPlans(),
    getAmcBenefits(),
    getFaqs(),
  ]);
  const amcFaqs = allFaqs.filter((f) => !f.serviceId && f.category === "AMC Plans");
  const telLink = getTelLink(site);
  const amcMessage = getMessage(site, "amc");

  return (
    <>
      <PageJsonLd pageKey="amc-plans" />
      <InnerHero
        site={site}
        crumb="AMC Plans"
        badgeIcon={CalendarDays}
        badge={banner?.badge || "Annual Maintenance Contract"}
        title={banner?.title || "AC AMC"}
        highlight={banner?.highlight || "Plans"}
        text={banner?.description || "Keep your AC in top condition all year round. We schedule every service for you — you just enjoy the cooling."}
        image={banner?.image?.src || "/images/pages/amc-technician-v2.webp"}
        alt={banner?.image?.alt || "Samraj AC Service technician servicing an outdoor AC unit"}
        bookLabel={banner?.primaryCtaLabel || "Book AMC Now"}
        bookMessage={amcMessage}
        trust={trust}
      />

      <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionTitle title="Why Take an" highlight="AMC?" subtitle="A little care every few months saves a lot of money later." />
        <ul className="mx-auto mt-10 grid max-w-[1240px] gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {benefits
            .filter((benefit, index, list) => list.findIndex((candidate) => candidate.title === benefit.title && candidate.text === benefit.text) === index)
            .map(({ id, icon, title, text }, i) => {
            const Icon = icons[icon] || icons.snow;
            const st = benefitStyles[i % benefitStyles.length];
            return (
              <li key={id || title} className={`group flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-br p-5 text-center shadow-card ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-soft sm:flex-row sm:items-start sm:text-left ${st.card}`}>
                <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-sm transition group-hover:scale-105 ${st.tile}`}>
                  <Icon className={`h-8 w-8 ${st.icon}`} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-extrabold leading-tight text-ink sm:text-lg">{title}</h3>
                  <p className="mt-1 text-sm leading-snug text-muted">{text}</p>
                </div>
              </li>
            );
            })}
        </ul>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 py-14 text-white sm:py-20">
        <span aria-hidden="true" className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand-400/20 blur-3xl" />
        <span aria-hidden="true" className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-heading text-[1.75rem] font-extrabold sm:text-4xl">
              Choose Your <span className="text-brand-300">Plan</span>
            </h2>
            <p className="mt-2 text-sm text-brand-100 sm:text-base">Pricing depends on the number and type of ACs — call or WhatsApp for a quick quote.</p>
          </div>

          <ul className="mx-auto mt-10 grid max-w-[1140px] items-stretch gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <li
                key={plan.id || plan.name}
                className={`relative flex flex-col rounded-[28px] p-7 transition hover:-translate-y-1.5 ${
                  plan.popular
                    ? "bg-white text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.5)] ring-4 ring-brand-300 md:-my-4 md:py-11"
                    : "bg-white/10 ring-1 ring-white/25 backdrop-blur"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-lg">
                    <Crown className="h-4 w-4" aria-hidden="true" /> Most Popular
                  </span>
                )}
                <h3 className="font-heading text-2xl font-extrabold">{plan.name}</h3>
                <p className={`mt-1 text-sm ${plan.popular ? "text-muted" : "text-brand-100"}`}>{plan.forWhom}</p>
                <p className={`mt-5 font-heading text-3xl font-black ${plan.popular ? "text-brand-700" : "text-white"}`}>{plan.visits}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm font-semibold">
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${plan.popular ? "bg-gradient-to-br from-brand-500 to-brand-800 text-white" : "bg-white/20 text-white"}`}>
                        <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden="true" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={getWhatsappLink(site, `${amcMessage} Plan: ${plan.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`shine mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition hover:brightness-110 sm:w-auto ${
                    plan.popular ? "bg-gradient-to-r from-brand-800 to-brand-600 text-white shadow-soft" : "bg-white text-brand-800"
                  }`}
                >
                  <WhatsAppIcon className="h-5 w-5" /> Get a Quote
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-soft ring-1 ring-brand-100">
          <Image src="/images/pages/commercial-rooftop.webp" alt="Samraj AC Service technician servicing rooftop commercial AC units" fill sizes="(max-width: 1024px) 100vw, 640px" quality={90} className="object-cover" />
        </div>
        <div>
          <h2 className="font-heading text-[1.75rem] font-extrabold leading-tight text-ink sm:text-4xl">
            For Homes, Offices <span className="text-brand-700">&amp; Shops</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Whether it&apos;s one split AC at home or many units in an office or shop, we make a plan that fits your ACs and your schedule. Our team visits on time, keeps a record of each service and tells you early if any part needs attention.
          </p>
          <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={getWhatsappLink(site, amcMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="shine inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-800 to-brand-600 px-6 py-3 text-sm font-extrabold text-white shadow-soft"
            >
              <WhatsAppIcon className="h-5 w-5" /> Enquire for AMC
            </a>
            <a href={telLink} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-700 px-6 py-[10px] text-sm font-extrabold text-brand-800 hover:bg-brand-50">
              <Phone className="h-4 w-4" fill="currentColor" aria-hidden="true" /> Call Now
            </a>
          </div>
        </div>
      </section>

      {amcFaqs.length > 0 && (
        <section className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">
          <SectionTitle title="AMC" highlight="FAQs" />
          <div className="mx-auto mt-8 max-w-[1100px]">
            <FaqLangToggle className="mb-5" />
            <FaqList items={amcFaqs} name="faq-amc" />
          </div>
        </section>
      )}

      <BookCta />
    </>
  );
}
