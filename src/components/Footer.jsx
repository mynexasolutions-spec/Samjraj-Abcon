import Link from "next/link";
import { ChevronRight, Globe, MapPin, Phone } from "lucide-react";
import Logo from "./ui/Logo";
import SmartImage from "./ui/SmartImage";
import { FacebookIcon, GoogleIcon, InstagramIcon, YoutubeIcon } from "./ui/Icons";
import { images } from "@/data/images";
import { navLinks, getPhones } from "@/lib/site-utils";

function Skyline({ className = "" }) {
  return (
    <svg viewBox="0 0 320 120" fill="none" stroke="currentColor" strokeWidth="1.4" className={className} aria-hidden="true">
      <path d="M0 118h320" />
      <path d="M20 118V60h18v58M24 60V48h10v12M29 48V36" />
      <path d="M48 118V74h14v44M52 74V66h6v8" />
      <path d="M90 118V58h70v60M90 58l6-10h58l6 10M98 48V38h54v10M104 38l4-8h34l4 8" />
      <path d="M112 118V86a13 13 0 0 1 26 0v32M100 118V96h8v22M142 118V96h8v22" />
      <path d="M96 66h58M96 74h58" />
      <circle cx="125" cy="52" r="2" />
      <path d="M100 30v-6M150 30v-6M125 30v-8" />
      <path d="M180 118V40h16v78M184 40V30h8v10M188 30V18" />
      <path d="M206 118V64h22v54M212 64V56h10v8" />
      <path d="M238 118V48h14v70M242 48l3-8 3 8" />
      <path d="M262 118V70h20v48M290 118V82h16v36" />
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <path key={r} d={`M184 ${50 + r * 10}h8M242 ${58 + r * 9}h6`} />
      ))}
    </svg>
  );
}

function Heading({ children }) {
  return <h3 className="font-heading text-lg font-extrabold text-white">{children}</h3>;
}

function SocialIcon({ icon }) {
  const name = (icon || "").toLowerCase();
  if (name.includes("facebook")) return <FacebookIcon className="h-5 w-5" />;
  if (name.includes("google")) return <GoogleIcon className="h-5 w-5" />;
  if (name.includes("instagram")) return <InstagramIcon className="h-5 w-5" />;
  if (name.includes("youtube")) return <YoutubeIcon className="h-5 w-5" />;
  return <Globe className="h-5 w-5" />;
}

const socialStyles = {
  facebook: "bg-[#1877f2] text-white",
  google: "bg-white text-ink",
  instagram: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white",
  youtube: "bg-[#ff0000] text-white",
};

export default function Footer({ site, services = [] }) {
  const phones = getPhones(site);
  return (
    <footer className="relative mt-6 overflow-hidden bg-gradient-to-br from-brand-900 via-brand-950 to-[#061c4d] text-brand-100">
      <span aria-hidden="true" className="absolute -left-24 -top-32 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1360px] grid-cols-2 gap-x-6 gap-y-10 px-4 pb-10 pt-12 sm:px-6 sm:pt-14 lg:grid-cols-[auto_auto_minmax(0,1fr)_auto] lg:gap-x-10 lg:px-8 xl:gap-x-16">
        <div className="col-span-2 flex justify-center lg:col-span-1 lg:items-start">
          <div className="rounded-full shadow-[0_14px_30px_-12px_rgb(0_0_0/0.6)] ring-2 ring-white/25">
            <Logo size="lg" logo={site.logo} />
          </div>
        </div>

        <div>
          <Heading>Quick Links</Heading>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-1 whitespace-nowrap transition hover:text-white">
                  <ChevronRight className="h-4 w-4 text-brand-300 transition group-hover:translate-x-1" aria-hidden="true" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-last col-span-2 lg:order-none lg:col-span-1">
          <Heading>Our Services</Heading>
          <ul className="mt-4 columns-2 gap-x-6 text-sm [&>li]:mb-2.5 [&>li]:break-inside-avoid">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group inline-flex items-start gap-1 transition hover:text-white">
                  <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-300 transition group-hover:translate-x-1" aria-hidden="true" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Heading>Call Us</Heading>
          <ul className="mt-4 space-y-2.5 text-sm">
            {phones.map(({ number, href }) => (
              <li key={number}>
                <a href={href} className="inline-flex items-center gap-2 whitespace-nowrap font-bold transition hover:text-white">
                  <Phone className="h-4 w-4 text-brand-300" fill="currentColor" aria-hidden="true" /> +91 {number}
                </a>
              </li>
            ))}
          </ul>
          {site.socials?.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${s.label}`}
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition hover:scale-110 ${socialStyles[s.icon] || "bg-white/15 text-white"}`}
                >
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 border-t border-white/15 py-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="self-center">
            <Heading>Service Areas</Heading>
            <ul className="mt-4 flex flex-wrap gap-2">
              {[...new Set([site.address?.area, ...(site.nearbyAreas || []), "& Nearby Areas, Mumbai"].filter(Boolean))].map((area) => (
                <li key={area} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15">
                  <MapPin className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" /> {area}
                </li>
              ))}
            </ul>
            {site.footer?.tagline && <p className="mt-4 text-sm text-brand-100/90">{site.footer.tagline}</p>}
            {site.footer?.disclaimer && <p className="mt-2 max-w-2xl text-xs leading-relaxed text-brand-100/70">{site.footer.disclaimer}</p>}
          </div>

          <div className="relative hidden h-32 lg:block">
            {images.footerSkyline.src ? (
              <SmartImage image={images.footerSkyline} sizes="340px" className="object-contain object-bottom" />
            ) : (
              <Skyline className="absolute inset-0 h-full w-full text-white/60" />
            )}
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <p className="mx-auto max-w-[1360px] px-4 py-4 text-center text-xs text-brand-100/80 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {site.footer?.copyright || site.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
