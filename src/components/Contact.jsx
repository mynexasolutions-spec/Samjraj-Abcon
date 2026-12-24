import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, GoogleIcon, WhatsAppIcon } from "./ui/Icons";
import { getSiteConfig } from "@/lib/queries";
import { getPhones, getFullAddress, getMapsUrl, getMapEmbedUrl, getWhatsappLink, getMessage } from "@/lib/site-utils";

export default async function Contact({ section } = {}) {
  const site = await getSiteConfig();
  const phones = getPhones(site);
  const fullAddress = getFullAddress(site);
  const title = section?.title || "Get in Touch";
  const highlight = section?.highlight || "";
  const eyebrow = section?.eyebrow || "";
  const subtitle = section?.subtitle || "";
  const items = [
    ...phones.map(({ number, href }) => ({ icon: Phone, label: number, href })),
    ...(site.email ? [{ icon: Mail, label: site.email, href: `mailto:${site.email}` }] : []),
    { icon: MapPin, label: fullAddress, href: getMapsUrl(site), external: true },
  ];

  return (
    <section id="contact" className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">
      <div data-reveal="up" className="mx-auto grid gap-10 md:grid-cols-[1fr_auto_1.3fr] md:gap-10">
        <div>
          {eyebrow && (
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</p>
          )}
          <h2 className="font-heading text-2xl font-extrabold text-ink">
            {title}
            {highlight && <span className="text-brand-600"> {highlight}</span>}
          </h2>
          {subtitle && <p className="mt-2 text-sm leading-relaxed text-muted">{subtitle}</p>}
          <ul className="mt-5 space-y-4">
            {items.map(({ icon: Icon, label, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-start gap-3 text-base text-ink/90 transition hover:text-brand-700"
                >
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-brand-700 transition group-hover:scale-110" aria-hidden="true" />
                  <span className="max-w-[260px] [overflow-wrap:anywhere]">{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={getWhatsappLink(site, getMessage(site, "book"))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
            {site.googleUrl && (
              <a href={site.googleUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-card ring-1 ring-brand-100 transition hover:-translate-y-0.5">
                <GoogleIcon className="h-5 w-5" /> Find us on Google
              </a>
            )}
            {site.facebookUrl && (
              <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1877f2] px-4 py-2 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5">
                <FacebookIcon className="h-5 w-5" /> Facebook
              </a>
            )}
          </div>
        </div>

        <span aria-hidden="true" className="hidden w-0.5 rounded-full bg-brand-700 md:block" />

        <div>
          <h2 className="font-heading text-2xl font-extrabold text-ink">Our Location</h2>
          <div className="relative mt-5 aspect-[16/7] overflow-hidden rounded-2xl bg-brand-50 shadow-card ring-1 ring-brand-100">
            <iframe
              title={`Map: ${site.name}, ${site.address?.area || ""}`}
              src={getMapEmbedUrl(site)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
            <a
              href={getMapsUrl(site)}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-brand-700 px-4 py-1.5 text-sm font-bold text-white shadow-soft"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" /> {site.address?.area || "Open Map"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
