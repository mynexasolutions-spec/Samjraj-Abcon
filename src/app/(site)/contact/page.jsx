import Image from "next/image";
import { Check, Clock, Mail, MapPin, Phone, Snowflake } from "lucide-react";
import ContactHero from "@/components/ContactHero";
import ContactForm from "@/components/ContactForm";
import PageJsonLd from "@/components/PageJsonLd";
import { FacebookIcon, GoogleIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { getServices, getSiteConfig } from "@/lib/queries";
import { buildPageMetadata } from "@/lib/seo";
import {
  getFullAddress,
  getMapEmbedUrl,
  getMapsUrl,
  getMessage,
  getPhones,
  getServiceAreas,
  getWhatsappLink,
} from "@/lib/site-utils";

export async function generateMetadata() {
  const site = await getSiteConfig();
  return buildPageMetadata("contact", { site, path: "/contact" });
}

const promises = ["Same-day doorstep visits", "Trained & verified technicians", "Clear price before work starts"];

export default async function ContactPage() {
  const [site, services] = await Promise.all([getSiteConfig(), getServices()]);
  const phones = getPhones(site);
  const fullAddress = getFullAddress(site);
  const mapsUrl = getMapsUrl(site);
  const mapEmbedUrl = getMapEmbedUrl(site);
  const whatsappUrl = getWhatsappLink(site, getMessage(site, "book"));
  const areas = getServiceAreas(site);

  const cards = [
    {
      icon: Phone,
      title: "Call Us",
      numbers: phones,
      hint: "Tap a number to call",
      badge: "from-brand-600 to-brand-800",
      glow: "from-brand-400 to-sky-300",
    },
    {
      icon: WhatsAppIcon,
      title: "WhatsApp",
      value: "Chat & book instantly",
      hint: "Open chat",
      href: whatsappUrl,
      external: true,
      badge: "from-[#25d366] to-[#128c4a]",
      glow: "from-emerald-300 to-green-200",
    },
    {
      icon: Mail,
      title: "Email",
      value: site.email,
      hint: "Send a mail",
      href: `mailto:${site.email}`,
      badge: "from-sky-500 to-brand-700",
      glow: "from-sky-300 to-indigo-200",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value: fullAddress,
      hint: "Open in Maps",
      href: mapsUrl,
      external: true,
      badge: "from-rose-500 to-red-700",
      glow: "from-rose-300 to-orange-200",
    },
  ];

  return (
    <>
      <PageJsonLd pageKey="contact" />
      <ContactHero />

      <section className="relative z-20 mx-auto max-w-[1360px] px-4 pb-12 pt-4 sm:px-6 sm:pb-16 lg:-mt-20 lg:px-8 lg:pt-0">
        <ul className="mx-auto grid max-w-[1240px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, value, numbers, hint, href, external, badge, glow }) => {
            const Card = numbers ? "div" : "a";
            return (
              <li key={title}>
                <Card
                  {...(numbers ? {} : { href })}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group relative flex h-full flex-col items-start overflow-hidden rounded-2xl bg-white p-6 shadow-[0_18px_40px_-20px_rgb(10_42_107/0.35)] ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-20px_rgb(10_42_107/0.45)] hover:ring-brand-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br opacity-50 blur-2xl transition duration-500 group-hover:scale-125 group-hover:opacity-80 ${glow}`}
                  />
                  <span className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-soft transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${badge}`}>
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h2 className="relative mt-5 font-heading text-xl font-extrabold text-ink">{title}</h2>
                  <p className="relative mt-1 flex-1 text-sm leading-snug text-muted [overflow-wrap:anywhere]">
                    {numbers
                      ? numbers.map((n) => (
                          <a key={n.number} href={n.href} className="block py-0.5 text-base font-extrabold text-ink transition hover:text-brand-700">
                            +91 {n.number}
                          </a>
                        ))
                      : value}
                  </p>
                  <span className="relative mt-4 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold text-brand-700 ring-1 ring-brand-100 transition group-hover:bg-brand-700 group-hover:text-white">
                    {hint}
                  </span>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="book" className="mx-auto max-w-[1360px] scroll-mt-28 px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <ContactForm site={site} services={services} />

          <div className="flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 p-7 text-white shadow-soft">
              <Snowflake aria-hidden="true" className="absolute -right-6 -top-6 h-32 w-32 text-white/10" strokeWidth={1.2} />
              <h2 className="relative font-heading text-2xl font-extrabold">Service Areas</h2>
              <ul className="relative mt-4 flex flex-wrap gap-2">
                {areas.map((a) => (
                  <li key={a} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-bold ring-1 ring-white/25 backdrop-blur">
                    <MapPin className="h-3.5 w-3.5 text-brand-200" aria-hidden="true" /> {a}
                  </li>
                ))}
              </ul>
              <ul className="relative mt-6 space-y-2.5 border-t border-white/15 pt-5">
                {promises.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm font-semibold">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-brand-700">
                      <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="relative mt-5 flex items-center gap-2 text-sm text-brand-100">
                <Clock className="h-5 w-5" aria-hidden="true" /> Call to confirm your visit slot.
              </p>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-[28px] shadow-card ring-1 ring-brand-100">
              <Image src="/images/pages/happy-family.webp" alt="Family enjoying cool air at home" fill sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/20 to-transparent" />
              <div className="relative flex h-full min-h-[240px] flex-col justify-end p-6 text-white">
                <p className="font-heading text-xl font-extrabold">Find us online</p>
                <p className="mt-0.5 text-sm text-brand-100">Reviews, photos and updates.</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {site.googleUrl && (
                    <a href={site.googleUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-md transition hover:-translate-y-0.5">
                      <GoogleIcon className="h-5 w-5" /> Google
                    </a>
                  )}
                  {site.facebookUrl && (
                    <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1877f2] px-4 py-2 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5">
                      <FacebookIcon className="h-5 w-5" /> Facebook
                    </a>
                  )}
                  {site.instagramUrl && (
                    <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] px-4 py-2 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5">
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-gradient-to-r from-brand-950 via-brand-800 to-brand-600 px-6 py-10 text-center text-white shadow-[0_30px_60px_-25px_rgb(10_42_107/0.7)] sm:px-12 sm:py-12 lg:text-left">
          <Snowflake aria-hidden="true" className="animate-float absolute -left-8 -top-8 h-36 w-36 text-white/10" strokeWidth={1.2} />
          <Snowflake aria-hidden="true" className="animate-float absolute -bottom-10 right-10 h-44 w-44 text-white/10 [animation-delay:1.5s]" strokeWidth={1.2} />
          <div className="relative flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
            <div>
              <h2 className="font-heading text-[1.7rem] font-black leading-tight sm:text-4xl">Need an AC Technician Today?</h2>
              <p className="mt-2 max-w-lg text-sm text-brand-100 sm:text-base">
                Call now for same-day service in {site.address.area} and nearby areas.
              </p>
            </div>
            <div className="flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
              {phones.map(({ number, href }) => (
                <a
                  key={number}
                  href={href}
                  className="shine inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-lg font-extrabold text-brand-800 shadow-lg transition hover:-translate-y-0.5"
                >
                  <Phone className="h-5 w-5" fill="currentColor" aria-hidden="true" /> {number}
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-8 py-3.5 text-lg font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-105"
              >
                <WhatsAppIcon className="h-6 w-6" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-4 pb-12 pt-6 sm:px-6 sm:pb-16 lg:px-8">
        <div className="relative mx-auto h-[420px] max-w-[1240px] overflow-hidden rounded-[28px] shadow-soft ring-1 ring-brand-100">
          <iframe
            title={`Map: ${site.name}, ${site.address.area}`}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 shadow-[0_20px_40px_-15px_rgb(10_42_107/0.5)] ring-1 ring-brand-100 backdrop-blur sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm sm:p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-700 text-white shadow-soft">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-base font-extrabold text-ink">{site.name}</p>
                <p className="mt-0.5 text-sm leading-snug text-muted">{fullAddress}</p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex rounded-full bg-brand-700 px-4 py-1.5 text-sm font-extrabold text-white transition hover:bg-brand-800"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
