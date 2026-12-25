import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { icons } from "./ui/Icons";
import { getWhatsappLink, getMessage } from "@/lib/site-utils";

export default function AmcBanner({ perks = [], section, site }) {
  return (
    <section id="amc" className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
      <div data-reveal="zoom" className="relative mx-auto grid items-center gap-8 overflow-hidden rounded-[28px] bg-gradient-to-r from-brand-900 via-brand-800 to-brand-600 px-6 py-8 text-white shadow-[0_30px_60px_-25px_rgb(10_42_107/0.7)] sm:px-10 lg:grid-cols-[1.15fr_auto_1fr] lg:gap-10 lg:py-10">
        <span aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <span aria-hidden="true" className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-brand-400/30 blur-3xl" />

        <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/30">
            <CalendarDays className="h-9 w-9" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-heading text-2xl font-extrabold leading-tight sm:text-3xl">
              {section?.title || "Annual Maintenance"}
              <br />
              {section?.highlight || "Contract (AMC)"}
            </h2>
            <p className="mt-3 max-w-sm text-sm text-brand-100">
              {section?.subtitle || "Keep your AC in top condition all year round with our affordable AMC plans."}
            </p>
          </div>
        </div>

        <span aria-hidden="true" className="relative hidden h-28 w-px bg-white/30 lg:block" />

        <div className="relative flex flex-col items-center gap-6">
          <ul className="grid w-full max-w-sm grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4 sm:gap-4">
            {perks.map((p) => {
              const Icon = icons[p.icon] || icons.gear;
              return (
                <li key={p.id || p.label?.join("-")} className="flex flex-col items-center text-center">
                  <Icon className="h-8 w-8" aria-hidden="true" />
                  <p className="mt-2 text-sm leading-tight text-brand-100">
                    {p.label?.[0]}
                    <br />
                    {p.label?.[1]}
                  </p>
                </li>
              );
            })}
          </ul>
          <a
            href={getWhatsappLink(site, getMessage(site, "amc"))}
            target="_blank"
            rel="noopener noreferrer"
            className="shine group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-base font-extrabold text-brand-800 shadow-lg transition hover:-translate-y-0.5"
          >
            Enquire for AMC
          </a>
          <Link href="/amc-plans" className="text-sm font-bold text-brand-100 underline-offset-4 hover:text-white hover:underline">
            View AMC plans
          </Link>
        </div>
      </div>
    </section>
  );
}
