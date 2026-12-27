import Image from "next/image";
import { notFound } from "next/navigation";
import { AlertTriangle, Award, Check, Clock, Phone, ShieldCheck, Tag, Zap } from "lucide-react";
import InnerHero from "@/components/InnerHero";
import ProcessSteps from "@/components/ProcessSteps";
import Services from "@/components/Services";
import BookCta from "@/components/BookCta";
import { FaqList } from "@/components/Faqs";
import FaqLangToggle from "@/components/ui/FaqLangToggle";
import SectionTitle from "@/components/ui/SectionTitle";
import { icons, WhatsAppIcon } from "@/components/ui/Icons";
import { getReasons, getServiceBySlug, getServices, getSiteConfig } from "@/lib/queries";
import { buildServiceMetadata, jsonLdString, serviceJsonLd } from "@/lib/seo";
import { getServiceMessage, getTelLink, getWhatsappLink } from "@/lib/site-utils";

const trust = [
  { icon: Zap, lines: ["Same-Day", "Service"] },
  { icon: ShieldCheck, lines: ["Verified", "Technicians"] },
  { icon: Tag, lines: ["Transparent", "Pricing"] },
  { icon: Award, lines: ["All Major", "Brands"] },
];

const signTones = [
  { card: "from-sky-50 to-white", tile: "bg-sky-100 text-sky-700" },
  { card: "from-orange-50 to-white", tile: "bg-orange-100 text-orange-600" },
  { card: "from-emerald-50 to-white", tile: "bg-emerald-100 text-emerald-700" },
  { card: "from-violet-50 to-white", tile: "bg-violet-100 text-violet-700" },
];

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [service, site] = await Promise.all([getServiceBySlug(slug), getSiteConfig()]);
  if (!service) return {};
  return buildServiceMetadata(service, site);
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const [service, site, allServices, reasons] = await Promise.all([
    getServiceBySlug(slug),
    getSiteConfig(),
    getServices(),
    getReasons(),
  ]);
  if (!service) notFound();

  const Icon = icons[service.icon] || icons.tools;
  const book = getServiceMessage(site, service.title);
  const telLink = getTelLink(site);
  const heroImg = service.heroImage?.src || service.cardImage?.src;
  const overviewImg = service.cardImage?.src || service.heroImage?.src;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(serviceJsonLd(service, site)) }} />
      <InnerHero
        site={site}
        crumb={service.title}
        parents={[{ label: "Services", href: "/services" }]}
        badgeIcon={Icon}
        badge="Service Details"
        title={service.title}
        highlight="in Mumbai"
        text={service.tagline}
        image={heroImg}
        alt={service.heroImage?.alt || service.title}
        imageAspect={service.heroAspect || "aspect-[4/3]"}
        imagePosition={service.heroPosition || "object-center"}
        bookLabel="Book This Service"
        bookMessage={book}
        trust={trust}
      />

      <section className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div>
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-soft">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-heading text-[1.75rem] font-extrabold leading-tight text-ink sm:text-4xl">
            What is <span className="text-brand-700">{service.title}?</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{service.intro}</p>

          <h3 className="mt-8 font-heading text-lg font-extrabold text-ink">What&apos;s included</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-ink/90 sm:text-base">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={getWhatsappLink(site, book)}
              target="_blank"
              rel="noopener noreferrer"
              className="shine inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-extrabold text-white shadow-soft transition hover:brightness-105"
            >
              <WhatsAppIcon className="h-5 w-5" /> Book on WhatsApp
            </a>
            <a href={telLink} className="inline-flex items-center gap-2 rounded-full border-2 border-brand-700 px-6 py-[10px] text-sm font-extrabold text-brand-800 transition hover:bg-brand-50">
              <Phone className="h-4 w-4" fill="currentColor" aria-hidden="true" /> {site.phone}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_30px_60px_-25px_rgb(10_42_107/0.5)] ring-1 ring-brand-100">
            {overviewImg && <Image src={overviewImg} alt={service.title} fill sizes="(max-width: 1024px) 100vw, 640px" quality={90} className="object-cover" />}
          </div>
          <div className="anim-pop absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft ring-1 ring-brand-100 sm:left-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="font-heading text-sm font-extrabold leading-tight text-ink">
              Same-Day Visit
              <br />
              <span className="font-semibold text-muted">{service.serviceAreaText}</span>
            </p>
          </div>
          <div className="anim-pop [--delay:0.2s] absolute -top-5 right-4 hidden items-center gap-2 rounded-full bg-gradient-to-r from-brand-800 to-brand-600 px-4 py-2 text-sm font-extrabold text-white shadow-soft sm:flex">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" /> All Brands
          </div>
        </div>
      </section>

      {service.signs.length > 0 && (
        <section className="bg-gradient-to-b from-brand-50/70 to-white">
          <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <SectionTitle title="When Do You" highlight="Need It?" subtitle={`Book ${service.title} if you notice any of these.`} />
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {service.signs.map((sign, i) => {
                const tone = signTones[i % signTones.length];
                const title = sign.title || sign;
                const text = sign.text || "";
                return (
                  <li
                    key={title}
                    className={`group flex items-center gap-4 rounded-2xl bg-gradient-to-br p-4 shadow-card ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-soft sm:p-5 lg:flex-col lg:items-start lg:gap-0 ${tone.card}`}
                  >
                    <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-heading text-xl font-black shadow-sm transition group-hover:scale-105 ${tone.tile}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 lg:mt-4">
                      <h3 className="font-heading text-lg font-extrabold leading-tight text-ink">{title}</h3>
                      <p className="mt-1 text-base leading-snug text-muted">{text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {reasons.length > 0 && (
        <section className="mx-auto grid max-w-[1360px] grid-cols-[minmax(0,1fr)] items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:px-8">
          <div className="relative order-last aspect-[4/3] overflow-hidden rounded-[28px] shadow-soft ring-1 ring-brand-100 lg:order-none">
            <Image src="/images/pages/contact-technician-v2.webp" alt="Samraj AC Service technician at the door for a service visit" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
          </div>
          <div>
            <h2 className="font-heading text-[1.75rem] font-extrabold leading-tight text-ink sm:text-4xl">
              Why Book With <span className="text-brand-700">{site.name}?</span>
            </h2>
            <ul className="mt-6 space-y-3.5">
              {reasons.map((r) => (
                <li key={r.id} className="flex items-center gap-3 text-base font-semibold text-ink/90 sm:text-lg">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white">
                    <Check className="h-4 w-4" strokeWidth={3.5} aria-hidden="true" />
                  </span>
                  {r.text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ProcessSteps />

      {service.faqs.length > 0 && (
        <section className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <SectionTitle title={service.title} highlight="FAQs" subtitle="Answers to what customers ask most." />
          <div className="mx-auto mt-8 max-w-[1100px]">
            <FaqLangToggle className="mb-5" />
            <FaqList items={service.faqs} name={`faq-${service.slug}`} />
          </div>
        </section>
      )}

      <BookCta />

      <section className="pb-6">
        <div className="mx-auto max-w-[1360px] px-4 pt-6 sm:px-6 lg:px-8">
          <SectionTitle title="Other" highlight="Services" />
        </div>
        <Services services={allServices} heading={false} exclude={service.slug} />
      </section>
    </>
  );
}
