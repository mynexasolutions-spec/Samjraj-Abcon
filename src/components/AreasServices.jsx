import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import { icons } from "./ui/Icons";
import { getAboutContent, getServices, getSiteConfig } from "@/lib/queries";
import { getPhones } from "@/lib/site-utils";

export default async function AreasServices() {
  const [site, about, services] = await Promise.all([getSiteConfig(), getAboutContent(), getServices()]);
  const phones = getPhones(site);
  const allServices = [
    ...services.map((s) => ({ href: `/services/${s.slug}`, Icon: icons[s.icon] || icons.tools, title: s.title, text: s.tagline })),
    { href: "/amc-plans", Icon: CalendarDays, title: "AC AMC Plans", text: "Yearly maintenance contracts for homes, offices and shops." },
  ];

  return (
    <section className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionTitle title={about.areasTitle || "AC Services"} highlight={about.areasHighlight || "Near You"} subtitle={about.areasSubtitle || "What we do and where we do it."} />

      <div className="mx-auto mt-6 max-w-4xl space-y-4 text-center text-base leading-relaxed text-muted sm:text-lg">
        {about.areasIntro1 && <p>{about.areasIntro1}</p>}
        {about.areasIntro2 && <p>{about.areasIntro2}</p>}
      </div>

      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h3 className="font-heading text-2xl font-black text-ink">Our AC Services</h3>
          <ul className="mt-5 space-y-3">
            {allServices.map(({ href, Icon, title, text }) => (
              <li key={href}>
                <Link href={href} className="group flex items-start gap-4 rounded-2xl bg-white p-4 shadow-card ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:ring-brand-300">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-heading text-base font-extrabold text-ink">{title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-2xl font-black text-ink">Areas We Serve</h3>
          <div className="mt-5 space-y-5">
            {(site.localityGroups || []).map((group) => (
              <div key={group.name} className="rounded-3xl bg-gradient-to-br from-brand-50 to-white p-5 ring-1 ring-brand-100">
                <h4 className="flex items-center gap-2 font-heading text-lg font-extrabold text-brand-800">
                  <MapPin className="h-5 w-5" aria-hidden="true" /> AC Service in {group.name}
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {(group.places || []).map((place) => (
                    <li key={place} className="rounded-full bg-white px-3 py-1.5 text-sm font-bold text-ink/85 ring-1 ring-brand-100">
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">
            Don&apos;t see your area? Call{" "}
            {phones.map(({ number, href }, i) => (
              <span key={number}>
                {i > 0 && " or "}
                <a href={href} className="font-extrabold text-brand-700 hover:underline">
                  {number}
                </a>
              </span>
            ))}{" "}
            and ask.
          </p>
        </div>
      </div>
    </section>
  );
}
