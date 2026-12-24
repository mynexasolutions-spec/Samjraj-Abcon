import Link from "next/link";
import { Check } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import SmartImage from "./ui/SmartImage";
import { icons } from "./ui/Icons";

export default function Services({
  services = [],
  heading = true,
  exclude,
  title = "Our AC",
  highlight = "Services",
  subtitle = "Complete AC Solutions for Homes, Offices and Shops.",
  eyebrow,
}) {
  if (!services.length) return null;
  const at = services.findIndex((s) => s.slug === exclude);
  const list = at < 0 ? services : [...services.slice(at + 1), ...services.slice(0, at)].slice(0, 6);
  return (
    <section id="services" className="mx-auto max-w-[1360px] px-4 pb-10 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
      {heading && <SectionTitle eyebrow={eyebrow} title={title} highlight={highlight} subtitle={subtitle} />}

      <ul className={`mx-auto grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-3 ${heading ? "mt-8 sm:mt-10" : ""}`}>
        {list.map(({ id, slug, cardImage, icon, title: name, short, includes }, i) => {
          const Icon = icons[icon] || icons.tools;
          const image = cardImage || { src: "", alt: name };
          const num = services.findIndex((s) => s.slug === slug) + 1;
          return (
            <li key={slug} data-reveal="up" data-delay={(i % 3) * 130}>
              <Link
                href={`/services/${slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_16px_36px_-20px_rgb(10_42_107/0.35)] ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-22px_rgb(10_42_107/0.5)] hover:ring-brand-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100">
                  <SmartImage
                    image={image}
                    sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 440px"
                    className={`transition duration-700 group-hover:scale-105 ${image.cutout ? "p-5" : ""}`}
                  />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-950/25 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 font-heading text-xs font-black tracking-wider text-brand-700 shadow-md">
                    {String(num).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col px-5 pb-5 pt-9">
                  {!image.iconInImage && (
                    <span className="absolute -top-7 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-[0_12px_22px_-8px_rgb(13_71_176/0.9)] ring-4 ring-white transition duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                  )}
                  <h3 className="font-heading text-xl font-black leading-tight text-ink">{name}</h3>
                  <p className="mt-1.5 text-base leading-snug text-muted">{short}</p>

                  <ul className="mt-4 space-y-2.5 border-t border-brand-100 pt-4">
                    {(includes || []).slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-base font-semibold leading-snug text-ink/90">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                          <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <span className="inline-flex items-center rounded-full bg-brand-50 px-6 py-2.5 text-base font-extrabold text-brand-700 ring-1 ring-brand-100 transition group-hover:bg-brand-700 group-hover:text-white group-hover:ring-brand-700">
                      View details
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
