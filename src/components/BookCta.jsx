import { Phone } from "lucide-react";
import Logo from "./ui/Logo";
import { getSiteConfig, getHomepageSections } from "@/lib/queries";
import { getPhones } from "@/lib/site-utils";

export default async function BookCta() {
  const [site, sections] = await Promise.all([getSiteConfig(), getHomepageSections()]);
  const section = sections.byKey.book_cta;
  const phones = getPhones(site);
  return (
    <section className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8">
      <div data-reveal="zoom" className="mx-auto flex flex-col items-center gap-6 rounded-[24px] bg-gradient-to-r from-brand-50 via-white to-brand-50 px-6 py-7 text-center shadow-card ring-1 ring-brand-100 md:flex-row md:text-left lg:px-10">
        <Logo size="md" className="hidden md:flex" logo={site.logo} />
        <span aria-hidden="true" className="hidden h-20 w-0.5 rounded-full bg-brand-700 md:block" />
        <div className="flex-1">
          <h2 className="font-heading text-2xl font-extrabold text-brand-800 sm:text-3xl">
            {section?.title || "Book Your AC Service Today!"}
          </h2>
          <p className="mt-1 text-sm text-ink/85 sm:text-base">
            {section?.subtitle || "Fast, Reliable & Professional AC Service in Bandra West, Mumbai and Nearby Areas."}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {phones.map(({ number, href }) => (
            <a
              key={number}
              href={href}
              className="shine inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-brand-800 to-brand-600 px-8 py-3 text-xl font-extrabold text-white shadow-soft transition hover:brightness-110"
            >
              <Phone className="h-6 w-6" fill="currentColor" aria-hidden="true" /> {number}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
