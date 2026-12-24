import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, ChevronRight, Home, Phone } from "lucide-react";
import { getTelLink, getWhatsappLink, getMessage } from "@/lib/site-utils";

export default function InnerHero({
  site,
  crumb,
  parents = [],
  badgeIcon: BadgeIcon,
  badge,
  title,
  highlight,
  text,
  image,
  alt,
  imagePosition = "object-center",
  imageAspect = "aspect-[16/9]",
  trust = [],
  bookMessage,
  bookLabel = "Book Now",
}) {
  const telLink = getTelLink(site);
  const message = bookMessage || getMessage(site, "book");
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_75%_20%,#ffffff_0%,#eaf3ff_50%,#d6e8fd_100%)] max-lg:flex max-lg:h-[calc(100svh-69px)] max-lg:min-h-[36rem] max-lg:flex-col">
      <span aria-hidden="true" className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/70 blur-3xl" />

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-12 lg:h-32">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="h-full w-full">
          <path d="M0 90C300 30 700 150 1100 100 1280 78 1380 60 1440 70V160H0Z" fill="#cfe4fd" opacity=".6" />
          <path d="M0 120C360 60 820 170 1440 90V160H0Z" fill="#2f7ff0" opacity=".85" />
          <path d="M0 140C420 100 900 175 1440 120V160H0Z" fill="#1257cf" />
        </svg>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1360px] grid-cols-[minmax(0,1fr)] flex-col justify-center px-4 py-3 max-lg:min-h-0 max-lg:flex-1 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-6 lg:px-8 lg:pb-32 lg:pt-12">
        <div className="contents lg:relative lg:z-10 lg:block">
          <nav aria-label="Breadcrumb" className="anim-rise min-w-0">
            <ol className="inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-card ring-1 ring-brand-100">
              <li className="flex shrink-0 items-center">
                <Link href="/" className="flex items-center gap-1.5 transition hover:text-brand-700">
                  <Home className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  <span className="max-sm:sr-only">Home</span>
                </Link>
              </li>
              {parents.map((c) => (
                <li key={c.href} className="flex shrink-0 items-center gap-1.5">
                  <ChevronRight className="h-4 w-4 text-brand-400" aria-hidden="true" />
                  <Link href={c.href} className="transition hover:text-brand-700">
                    {c.label}
                  </Link>
                </li>
              ))}
              <li className="flex min-w-0 items-center gap-1.5">
                <ChevronRight className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <span aria-current="page" className="truncate text-brand-800">
                  {crumb}
                </span>
              </li>
            </ol>
          </nav>

          {badge && (
            <p className="anim-rise [--delay:0.05s] mt-2 inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full bg-brand-100 px-3.5 py-1.5 text-[0.85rem] font-extrabold text-brand-900 shadow-card ring-1 ring-brand-200 lg:mt-4 lg:px-4 lg:py-2 lg:text-sm">
              {BadgeIcon && <BadgeIcon className="h-5 w-5 text-brand-600" aria-hidden="true" />} {badge}
            </p>
          )}

          <h1 className="anim-rise [--delay:0.1s] mt-2 font-heading text-[clamp(1.75rem,min(9vw,4.8svh),3rem)] font-black leading-[1.1] text-brand-950 lg:mt-4 lg:text-[3.6rem]">
            {title}{" "}
            {highlight && (
              <span className="relative inline-block text-brand-600">
                {highlight}
                <svg viewBox="0 0 200 18" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-3 w-full" aria-hidden="true">
                  <path d="M3 13C50 4 140 2 197 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            )}
          </h1>

          {text && <p className="anim-rise [--delay:0.2s] mt-2.5 max-w-lg text-[0.95rem] leading-snug text-ink/85 sm:text-lg lg:mt-6 lg:leading-normal">{text}</p>}

          <div className="anim-rise [--delay:0.3s] mt-3 flex gap-2.5 sm:gap-4 lg:mt-7">
            <a
              href={getWhatsappLink(site, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="shine inline-flex flex-[1.35] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-brand-700 to-brand-500 px-3 py-2.5 text-[0.92rem] font-extrabold text-white shadow-[0_14px_30px_-10px_rgb(18_87_207/0.8)] transition hover:brightness-110 sm:flex-none sm:gap-2.5 sm:px-8 sm:py-3.5 sm:text-base"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" /> {bookLabel}
            </a>
            <a
              href={telLink}
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-brand-600 bg-white px-3 py-2 text-[0.92rem] font-extrabold text-brand-950 transition hover:bg-brand-50 sm:flex-none sm:gap-2.5 sm:px-8 sm:py-3 sm:text-base"
            >
              <Phone className="h-5 w-5 text-brand-600" fill="currentColor" aria-hidden="true" /> Call Now
            </a>
          </div>

          {trust.length > 0 && (
            <ul className="anim-rise [--delay:0.4s] relative mt-2 grid auto-cols-fr grid-flow-col rounded-2xl bg-white/90 px-1 py-2 shadow-card ring-1 ring-brand-100 backdrop-blur max-lg:order-2 lg:mt-8 lg:flex lg:w-max lg:items-center lg:rounded-full lg:px-5 lg:py-3">
              {trust.map(({ icon: Icon, lines }, i) => (
                <li key={lines[0]} className={`flex flex-col items-center gap-1 px-0.5 text-center lg:flex-row lg:gap-3 lg:px-4 lg:text-left ${i === 0 ? "lg:pl-0" : "border-l border-brand-200"}`}>
                  <Icon className="h-6 w-6 shrink-0 text-brand-600 lg:h-7 lg:w-7" strokeWidth={2} aria-hidden="true" />
                  <span className="text-[0.74rem] font-semibold leading-tight text-ink/90 sm:text-sm">
                    <span className="font-extrabold">{lines[0]}</span>
                    <br />
                    {lines[1]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="anim-pop [--delay:0.25s] relative mx-auto w-full max-w-[640px] max-lg:order-1 max-lg:mt-3 max-lg:flex max-lg:min-h-[9rem] max-lg:flex-col lg:max-w-none">
          <div className={`relative ${imageAspect} overflow-hidden rounded-3xl shadow-[0_30px_60px_-25px_rgb(10_42_107/0.55)] ring-1 ring-brand-100 max-lg:min-h-0`}>
            {image ? (
              <Image
                src={image}
                alt={alt || title}
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                loading="eager"
                fetchPriority="high"
                quality={90}
                className={`object-cover ${imagePosition}`}
              />
            ) : (
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-brand-100 via-brand-50 to-white" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
