import { Award, CalendarDays, CircleHelp, CreditCard, Layers, MessageCircleQuestion, Phone, ShieldCheck, Tag, Zap } from "lucide-react";
import InnerHero from "@/components/InnerHero";
import BookCta from "@/components/BookCta";
import PageJsonLd from "@/components/PageJsonLd";
import { FaqList } from "@/components/Faqs";
import FaqLangToggle from "@/components/ui/FaqLangToggle";
import { icons, WhatsAppIcon } from "@/components/ui/Icons";
import { getFaqs, getHeroBanner, getServices, getSiteConfig } from "@/lib/queries";
import { buildPageMetadata, faqJsonLd, jsonLdString } from "@/lib/seo";
import { getMessage, getTelLink, getWhatsappLink, slugify } from "@/lib/site-utils";

export async function generateMetadata() {
  const site = await getSiteConfig();
  return buildPageMetadata("faqs", { site, path: "/faqs" });
}

const trust = [
  { icon: Zap, lines: ["Quick", "Response"] },
  { icon: ShieldCheck, lines: ["Verified", "Technicians"] },
  { icon: Tag, lines: ["Transparent", "Pricing"] },
  { icon: Award, lines: ["Reliable", "Service"] },
];

const categoryIcons = {
  "Booking & Visit": CalendarDays,
  "Pricing & Payment": CreditCard,
};

export default async function FaqsPage() {
  const [site, banner, allFaqs, services] = await Promise.all([
    getSiteConfig(),
    getHeroBanner("faqs"),
    getFaqs(),
    getServices(),
  ]);
  const standalone = allFaqs.filter((f) => !f.serviceId);
  const general = standalone.filter((f) => f.category === "General");
  const extraCats = [...new Map(standalone.filter((f) => f.category !== "General").map((f) => [f.category, f])).values()].sort(
    (a, b) => a.categoryOrder - b.categoryOrder,
  );

  const groups = [
    ...(general.length ? [{ title: "General", kind: "General", icon: CircleHelp, items: general }] : []),
    ...extraCats.map((f) => ({ title: f.category, kind: f.category, icon: categoryIcons[f.category] || CircleHelp, items: standalone.filter((x) => x.category === f.category) })),
    ...services.filter((s) => s.faqs.length).map((s) => ({ title: s.title, kind: "Service", icon: icons[s.icon] || icons.tools, items: s.faqs })),
  ];

  const faqLd = faqJsonLd(groups);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqLd) }} />
      <PageJsonLd pageKey="faqs" />
      <InnerHero
        site={site}
        crumb="FAQs"
        badgeIcon={CircleHelp}
        badge={banner?.badge || "Help Centre"}
        title={banner?.title || "Frequently Asked"}
        highlight={banner?.highlight || "Questions"}
        text={banner?.description || "Everything you want to know about our AC services, booking, pricing and AMC plans."}
        image={banner?.image?.src || "/images/pages/faq-ac-tools-v2.webp"}
        alt={banner?.image?.alt || "Opened split AC with a multimeter and a Samraj AC Service tool bag"}
        trust={trust}
      />

      <section className="mx-auto grid max-w-[1360px] grid-cols-[minmax(0,1fr)] gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-10 lg:px-8">
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden lg:rounded-2xl lg:bg-white lg:shadow-[0_18px_40px_-20px_rgb(10_42_107/0.35)] lg:ring-1 lg:ring-brand-100">
            <div className="hidden items-center gap-3 bg-gradient-to-r from-brand-700 to-brand-500 px-5 py-4 text-white lg:flex">
              <Layers className="h-6 w-6" aria-hidden="true" />
              <p className="font-heading text-lg font-extrabold">FAQ Topics</p>
            </div>
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:block lg:overflow-visible lg:p-2 lg:pb-2">
              {groups.map((g) => {
                const Icon = g.icon;
                return (
                  <li key={g.title} className="shrink-0 lg:border-b lg:border-brand-100 lg:last:border-b-0">
                    <a
                      href={`#${slugify(g.title)}`}
                      className="flex items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-card ring-1 ring-brand-100 transition hover:bg-brand-50 hover:text-brand-700 lg:rounded-xl lg:bg-transparent lg:px-3 lg:py-3 lg:shadow-none lg:ring-0"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                      <span className="flex-1">{g.title}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-600 p-5 text-white shadow-soft lg:block">
            <MessageCircleQuestion className="h-8 w-8" aria-hidden="true" />
            <p className="mt-3 font-heading text-lg font-extrabold">Still have a question?</p>
            <p className="mt-1 text-sm text-brand-100">We reply quickly on WhatsApp.</p>
            <a
              href={getWhatsappLink(site, getMessage(site, "book"))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-brand-800"
            >
              <WhatsAppIcon className="h-5 w-5" /> Ask Us
            </a>
          </div>
        </aside>

        <div className="min-w-0 space-y-12">
          <FaqLangToggle className="-mb-6" />
          {groups.map((g, gi) => (
            <div key={g.title} id={slugify(g.title)} className="scroll-mt-28">
              <div className="flex items-stretch gap-3">
                <span aria-hidden="true" className="w-1.5 rounded-full bg-gradient-to-b from-brand-500 to-brand-800" />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-600">{g.kind}</p>
                  <h2 className="font-heading text-2xl font-black text-ink sm:text-[1.7rem]">
                    {g.kind === "Service" ? g.title : g.title === "General" ? "General Questions" : g.title}
                  </h2>
                </div>
              </div>
              <div className="mt-5">
                <FaqList items={g.items} name={`faq-${slugify(g.title)}`} firstOpen={gi === 0} />
              </div>
            </div>
          ))}

          <div className="flex flex-col items-center gap-4 rounded-2xl bg-brand-50 p-6 text-center ring-1 ring-brand-100 sm:flex-row sm:text-left lg:hidden">
            <p className="flex-1 font-heading text-lg font-extrabold text-ink">Still have a question?</p>
            <a href={getTelLink(site)} className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-extrabold text-white">
              <Phone className="h-4 w-4" fill="currentColor" aria-hidden="true" /> Call Us
            </a>
          </div>
        </div>
      </section>

      <BookCta />
    </>
  );
}
