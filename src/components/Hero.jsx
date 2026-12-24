import Image from "next/image";
import { ArrowRight, Award, BadgeCheck, CalendarCheck, Gauge, Phone, ShieldCheck, Snowflake, Tag } from "lucide-react";
import { getTelLink, getWhatsappLink, getMessage } from "@/lib/site-utils";

const trust = [
  { icon: BadgeCheck, lines: ["Verified", "Technicians"] },
  { icon: Gauge, lines: ["Quick", "Doorstep Service"] },
  { icon: ShieldCheck, lines: ["Genuine", "Spare Parts"] },
  { icon: Tag, lines: ["Transparent", "Pricing"] },
];

const flakes = [
  { left: "57%", top: "68%", size: "h-5 w-5", delay: "0s" },
  { left: "69%", top: "61%", size: "h-7 w-7", delay: "1.2s" },
  { left: "79%", top: "58%", size: "h-9 w-9", delay: "0.6s" },
];
const mobileFlakes = [
  { left: "14%", top: "76%", size: "h-6 w-6", delay: "0s" },
  { left: "48%", top: "80%", size: "h-5 w-5", delay: "1.2s" },
  { left: "66%", top: "72%", size: "h-5 w-5", delay: "0.6s" },
];

function Leaf({ className = "", style }) {
  return (
    <svg viewBox="0 0 40 24" className={className} style={style} aria-hidden="true">
      <path d="M2 14C10 2 28 0 38 6 32 18 14 24 2 14Z" fill="#6cc04a" />
      <path d="M2 14C14 11 26 9 38 6" stroke="#3f8f2a" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

function Flakes({ items }) {
  return items.map((f) => (
    <Snowflake
      key={f.left}
      className={`animate-float absolute text-white drop-shadow-[0_2px_6px_rgba(47,127,240,0.6)] ${f.size}`}
      style={{ left: f.left, top: f.top, animationDelay: f.delay }}
      strokeWidth={1.8}
    />
  ));
}

export default function Hero({ banner, site }) {
  if (!banner) return null;
  const lines = (banner.title || "").split("\n");
  const primaryHref = banner.primaryCtaHref || getWhatsappLink(site, getMessage(site, "book"));
  const primaryExternal = /^https?:\/\//.test(primaryHref) || primaryHref.startsWith("/") === false;
  const secondaryHref = banner.secondaryCtaHref || getTelLink(site);

  return (
    <section id="home" className="relative flex flex-col overflow-hidden max-lg:flex-1 lg:block lg:bg-[#e8f2fd]">
      {banner.image?.src && (
        <Image
          src={banner.image.src}
          alt={banner.image.alt || banner.title}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          unoptimized
          className="hidden object-cover object-right lg:block"
        />
      )}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-white/70 to-transparent lg:block" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <Flakes items={flakes} />
        <Leaf className="animate-float absolute h-6 w-10 -rotate-12" style={{ left: "50%", top: "62%", animationDelay: "0.4s" }} />
        <Leaf className="animate-float absolute h-5 w-8 rotate-12" style={{ left: "62%", top: "77%", animationDelay: "1.6s" }} />
        <Leaf className="animate-float absolute h-6 w-10 rotate-[20deg]" style={{ left: "86%", top: "55%", animationDelay: "0.9s" }} />
      </div>

      <div className="relative mx-auto w-full max-w-[1360px] shrink-0 px-4 pt-3 sm:px-6 sm:pt-6 lg:flex lg:min-h-[700px] lg:items-center lg:px-8 lg:pb-44 lg:pt-10 xl:min-h-[730px]">
        <div className="relative z-10 lg:max-w-[620px]">
          {banner.badge && (
            <p className="anim-rise inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[0.85rem] font-extrabold text-brand-950 shadow-card ring-1 ring-brand-100 sm:px-4 sm:py-2 sm:text-base">
              <Award className="h-4 w-4 text-brand-600 sm:h-5 sm:w-5" aria-hidden="true" /> {banner.badge}
            </p>
          )}

          <h1 className="anim-rise [--delay:0.1s] mt-2 font-heading text-[clamp(1.75rem,min(8.2vw,4.8svh),3rem)] font-black leading-[1.12] text-brand-950 sm:mt-4 lg:mt-5 lg:text-[3.1rem] lg:leading-[1.08] xl:text-[3.5rem]">
            {lines.map((line, i) => (
              <span key={i}>
                {line}
                {i < lines.length - 1 && <br />}
                {i === lines.length - 1 && " "}
              </span>
            ))}
            {banner.highlight && (
              <span className="relative inline-block text-brand-600">
                {banner.highlight}
                <svg viewBox="0 0 240 18" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2.5 w-full sm:-bottom-2 sm:h-4" aria-hidden="true">
                  <path d="M4 14C60 5 150 2 236 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            )}
          </h1>

          {banner.description && (
            <p className="anim-rise [--delay:0.25s] mt-3 max-w-md text-[0.95rem] leading-snug text-ink/85 sm:mt-5 sm:text-lg lg:mt-6 lg:leading-normal">
              {banner.description}
            </p>
          )}

          <div className="anim-rise [--delay:0.4s] mt-3 flex items-stretch gap-2.5 sm:mt-6 sm:gap-4 lg:mt-7">
            <a
              href={primaryHref}
              {...(primaryExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="shine group inline-flex flex-[1.35] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-700 to-brand-500 px-3 py-2.5 text-[0.92rem] font-extrabold text-white shadow-[0_14px_30px_-10px_rgb(18_87_207/0.8)] transition hover:brightness-110 sm:flex-none sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
            >
              <CalendarCheck className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
              {banner.primaryCtaLabel || "Book AC Service"}
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1 max-[399px]:hidden" aria-hidden="true" />
            </a>
            <a
              href={secondaryHref}
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-brand-600 bg-white px-3 py-2 text-[0.92rem] font-extrabold text-brand-950 transition hover:bg-brand-50 sm:flex-none sm:gap-2.5 sm:px-8 sm:py-3 sm:text-base"
            >
              <Phone className="h-4 w-4 text-brand-600 sm:h-5 sm:w-5" fill="currentColor" aria-hidden="true" /> {banner.secondaryCtaLabel || "Call Now"}
            </a>
          </div>

          <ul className="anim-rise [--delay:0.5s] mt-8 hidden w-max items-center lg:flex">
            {trust.map(({ icon: Icon, lines: l }, i) => (
              <li key={l[0]} className={`flex items-center gap-2.5 px-3 xl:px-4 ${i === 0 ? "pl-0 xl:pl-0" : "border-l border-brand-200"}`}>
                <Icon className="h-7 w-7 shrink-0 text-brand-600 xl:h-8 xl:w-8" strokeWidth={1.8} aria-hidden="true" />
                <span className="whitespace-nowrap text-sm font-semibold leading-tight text-ink/90">
                  {l[0]}
                  <br />
                  {l[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative min-h-[8rem] flex-1 lg:hidden">
        {(banner.mobileImage?.src || banner.image?.src) && (
          <Image
            src={banner.mobileImage?.src || banner.image?.src}
            alt={banner.mobileImage?.alt || banner.image?.alt || banner.title}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            unoptimized
            className="object-contain object-center"
          />
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Flakes items={mobileFlakes} />
          <Leaf className="animate-float absolute h-4 w-7 -rotate-12" style={{ left: "7%", top: "62%", animationDelay: "0.4s" }} />
          <Leaf className="animate-float absolute h-3.5 w-6 rotate-12" style={{ left: "34%", top: "90%", animationDelay: "1.6s" }} />
          <Leaf className="animate-float absolute h-4 w-7 rotate-[20deg]" style={{ left: "85%", top: "66%", animationDelay: "0.9s" }} />
        </div>
      </div>

      <ul className="relative grid shrink-0 grid-cols-4 rounded-t-[1.75rem] bg-white/75 px-1 py-2 backdrop-blur lg:hidden">
        {trust.map(({ icon: Icon, lines: l }, i) => (
          <li key={l[0]} className={`flex flex-col items-center gap-1 px-0.5 text-center ${i === 0 ? "" : "border-l border-brand-200"}`}>
            <Icon className="h-6 w-6 shrink-0 text-brand-600" strokeWidth={1.8} aria-hidden="true" />
            <span className="text-[0.74rem] font-bold leading-tight text-ink/90 sm:text-sm">
              {l[0]}
              <br />
              {l[1]}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
