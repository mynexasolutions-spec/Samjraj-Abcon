import Image from "next/image";
import Link from "next/link";
import { AirVent, BadgeCheck, CalendarCheck, ClipboardCheck, Cog, Phone, ShieldCheck, SprayCan, Wrench, Zap } from "lucide-react";
import { getHeroBanner, getSiteConfig } from "@/lib/queries";
import { getTelLink, getWhatsappLink, getMessage } from "@/lib/site-utils";

const trust = [
  { icon: ShieldCheck, label: "Trained Technicians" },
  { icon: Zap, label: "Quick Service" },
  { icon: BadgeCheck, label: "Genuine Parts" },
];

const quick = [
  { icon: SprayCan, lines: ["AC Jet", "Cleaning"], href: "/services/ac-jet-cleaning" },
  { icon: Wrench, lines: ["AC Repair", "(PCB, Parts, etc.)"], href: "/services/pcb-cooling-repair" },
  { icon: Cog, lines: ["New AC", "Installation"], href: "/services/ac-installation" },
  { icon: AirVent, lines: ["AC", "Uninstallation"], href: "/services/ac-shifting" },
  { icon: ClipboardCheck, lines: ["Annual", "Maintenance (AMC)"], href: "/amc-plans" },
];

export default async function ServicesHero() {
  const [banner, site] = await Promise.all([getHeroBanner("services"), getSiteConfig()]);
  const image = banner?.image?.src || "/images/pages/services-banner.webp";
  const alt = banner?.image?.alt || "Split AC cooling a bright living room";
  const lines = (banner?.title || "Our AC").split("\n");

  return (
    <>
      <section className="relative overflow-hidden bg-[#eef4fc] max-lg:flex max-lg:h-[calc(100svh-69px)] max-lg:min-h-[36rem] max-lg:flex-col max-lg:px-4 max-lg:pt-3">
        <Image src={image} alt={alt} fill sizes="100vw" loading="eager" fetchPriority="high" quality={90} className="hidden object-cover object-right lg:block" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-white via-white/85 to-transparent lg:block" />

        <div className="contents lg:relative lg:mx-auto lg:flex lg:max-w-[1360px] lg:min-h-[600px] lg:items-center lg:px-8 lg:pb-28 lg:pt-10 xl:min-h-[640px]">
          <div className="contents text-center lg:relative lg:z-10 lg:block lg:max-w-[640px] lg:text-left">
            <p className="anim-rise inline-flex items-center gap-2.5 self-center whitespace-nowrap rounded-lg bg-brand-100 px-3.5 py-2 text-[0.82rem] font-extrabold text-brand-950 ring-1 ring-brand-200 sm:px-4 sm:text-sm lg:self-auto">
              <AirVent className="h-5 w-5 text-brand-600" aria-hidden="true" /> {banner?.badge || "All Brands · Split & Window AC"}
            </p>

            <h1 className="anim-rise [--delay:0.1s] mt-2 text-center font-heading text-[clamp(1.75rem,min(9vw,4.8svh),3rem)] font-black leading-[1.1] text-brand-950 lg:mt-5 lg:text-left lg:text-[3.6rem]">
              {lines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < lines.length - 1 && <br />}
                  {i === lines.length - 1 && " "}
                </span>
              ))}
              {banner?.highlight && (
                <span className="relative inline-block text-brand-600">
                  {banner.highlight}
                  <svg viewBox="0 0 240 18" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-3 w-full sm:h-4" aria-hidden="true">
                    <path d="M3 13C60 4 170 2 237 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              )}
            </h1>

            <p className="anim-rise [--delay:0.25s] mx-auto mt-2.5 max-w-lg text-center text-[0.95rem] leading-snug text-ink/85 sm:text-lg lg:mx-0 lg:mt-6 lg:text-left lg:leading-normal">
              {banner?.description || "From a quick jet cleaning to PCB repair and new installation — trained technicians at your doorstep in Kurla West, Mumbai and nearby areas."}
            </p>

            <div className="anim-rise [--delay:0.4s] mt-3 flex justify-center gap-2.5 sm:gap-4 lg:mt-7 lg:justify-start">
              <a
                href={getWhatsappLink(site, getMessage(site, "book"))}
                target="_blank"
                rel="noopener noreferrer"
                className="shine inline-flex flex-[1.35] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-700 to-brand-500 px-3 py-2.5 text-[0.92rem] font-extrabold text-white shadow-[0_14px_30px_-10px_rgb(18_87_207/0.8)] transition hover:brightness-110 sm:flex-none sm:gap-2.5 sm:px-8 sm:py-3.5 sm:text-base"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" /> {banner?.primaryCtaLabel || "Book Now"}
              </a>
              <a
                href={getTelLink(site)}
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-brand-600 bg-white px-3 py-2 text-[0.92rem] font-extrabold text-brand-950 transition hover:bg-brand-50 sm:flex-none sm:gap-2.5 sm:px-8 sm:py-3 sm:text-base"
              >
                <Phone className="h-5 w-5 text-brand-600" fill="currentColor" aria-hidden="true" /> Call Now
              </a>
            </div>

            <ul className="anim-rise [--delay:0.5s] relative grid auto-cols-fr grid-flow-col py-2 max-lg:order-2 lg:mt-8 lg:flex lg:justify-start">
              {trust.map(({ icon: Icon, label }, i) => (
                <li key={label} className={`flex flex-col items-center justify-center gap-1 px-1 text-center lg:flex-row lg:gap-2.5 lg:px-4 ${i === 0 ? "lg:pl-0" : "border-l border-brand-200"}`}>
                  <Icon className="h-6 w-6 shrink-0 text-brand-600 lg:h-7 lg:w-7" strokeWidth={2} aria-hidden="true" />
                  <span className="text-[0.74rem] font-bold leading-tight text-ink/90 sm:text-base">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mt-3 min-h-[9rem] flex-1 max-lg:order-1 max-lg:-mx-4 lg:hidden">
          <Image src={image} alt="" fill sizes="100vw" quality={90} className="object-cover object-[80%_center]" />
        </div>
      </section>

      <section aria-label="Popular services" className="relative z-20 mx-auto max-w-[1360px] px-4 pt-3 sm:px-6 lg:-mt-24 lg:px-8 lg:pt-0">
        <ul className="grid grid-cols-2 gap-1 rounded-[24px] border border-white bg-white/95 p-2 shadow-[0_24px_50px_-20px_rgb(10_42_107/0.35)] ring-1 ring-brand-100 backdrop-blur-md sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-brand-100 lg:p-3">
          {quick.map(({ icon: Icon, lines: l, href }, i) => (
            <li key={href} className={i === quick.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
              <Link
                href={href}
                className="group flex h-full flex-col items-center gap-2 rounded-2xl px-2 py-4 text-center transition hover:bg-brand-50 lg:rounded-none lg:hover:bg-transparent"
              >
                <Icon className="h-9 w-9 text-brand-600 transition group-hover:scale-110 sm:h-10 sm:w-10" strokeWidth={1.8} aria-hidden="true" />
                <span className="font-heading text-sm font-extrabold leading-tight text-ink sm:text-base">
                  {l[0]}
                  <br />
                  <span className={l[1].includes("(") ? "text-xs font-semibold text-ink/75 sm:text-sm" : ""}>{l[1]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
