"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone } from "lucide-react";
import Logo from "./ui/Logo";
import Sidebar from "./ui/Sidebar";
import { navLinks, isActive, getPhones, getTelLink } from "@/lib/site-utils";

// Full-width bar stuck to the top: logo | links in a soft tray (active = blue pill) | call button
export default function Navbar({ site, services = [] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), []);
  const [dropdown, setDropdown] = useState(false);
  const phones = getPhones(site);
  const telLink = getTelLink(site);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-brand-100/70 bg-white/90 shadow-[0_10px_26px_-18px_rgb(10_42_107/0.45)] backdrop-blur-xl">
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8"
        >
          <Logo logo={site.logo} />

          <ul className="hidden items-center gap-1 rounded-full bg-brand-50/80 p-1 ring-1 ring-brand-100 lg:flex">
            {navLinks.map((l) => {
              const current = isActive(pathname, l.href);
              const linkClass = `flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-bold transition-all duration-200 xl:px-5 ${
                current
                  ? "bg-gradient-to-r from-brand-700 to-brand-500 text-white shadow-[0_8px_18px_-8px_rgb(18_87_207/0.9)]"
                  : "text-ink/80 hover:bg-white hover:text-brand-700 hover:shadow-card"
              }`;

              if (l.href !== "/services") {
                return (
                  <li key={l.href}>
                    <Link href={l.href} aria-current={current ? "page" : undefined} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={l.href}
                  onMouseEnter={() => setDropdown(true)}
                  onMouseLeave={() => setDropdown(false)}
                  onFocus={() => setDropdown(true)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false);
                  }}
                  onKeyDown={(e) => e.key === "Escape" && setDropdown(false)}
                >
                  <Link href={l.href} aria-current={current ? "page" : undefined} aria-haspopup="true" aria-expanded={dropdown} className={linkClass}>
                    {l.label}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${dropdown ? "rotate-180" : ""}`} strokeWidth={2.6} aria-hidden="true" />
                  </Link>

                  <div
                    inert={!dropdown}
                    className={`absolute left-1/2 top-[calc(100%-1.75rem)] z-50 w-[1040px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-7 transition duration-200 ${
                      dropdown ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-20px_rgb(10_42_107/0.45)] ring-1 ring-brand-100">
                      <ul className="grid max-h-[calc(100dvh-11rem)] grid-cols-3 gap-1 overflow-y-auto p-3">
                        {services.map((sv) => (
                          <li key={sv.slug}>
                            <Link
                              href={`/services/${sv.slug}`}
                              onClick={() => setDropdown(false)}
                              className="group flex h-full items-center gap-3 rounded-xl p-2 transition hover:bg-brand-50"
                            >
                              <span className="relative block h-[3.25rem] w-[4.25rem] shrink-0 overflow-hidden rounded-xl bg-brand-50 ring-1 ring-brand-100 transition group-hover:ring-brand-400">
                                {sv.cardImage?.src && (
                                  <Image
                                    src={sv.cardImage.src}
                                    alt=""
                                    fill
                                    sizes="68px"
                                    className="object-cover transition duration-500 group-hover:scale-110"
                                  />
                                )}
                              </span>
                              <span className="min-w-0">
                                <span className="block font-heading text-sm font-extrabold leading-tight text-ink">{sv.title}</span>
                                <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-muted">{sv.short}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between gap-4 border-t border-brand-100 bg-brand-50/70 px-5 py-3">
                        <Link href="/services" onClick={() => setDropdown(false)} className="text-sm font-extrabold text-brand-700 hover:text-brand-900">
                          View all services
                        </Link>
                        <span className="flex flex-wrap justify-end gap-x-5 gap-y-1">
                          {phones.map(({ number, href }) => (
                            <a key={number} href={href} className="inline-flex items-center gap-2 text-sm font-extrabold text-ink hover:text-brand-700">
                              <Phone className="h-4 w-4 text-brand-600" fill="currentColor" aria-hidden="true" /> {number}
                            </a>
                          ))}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={telLink}
              className="shine hidden items-center gap-2.5 rounded-full bg-gradient-to-r from-brand-800 to-brand-500 py-1.5 pl-1.5 pr-5 text-base font-extrabold text-white shadow-[0_10px_22px_-10px_rgb(18_87_207/0.9)] transition hover:brightness-110 sm:inline-flex"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                <Phone className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true" />
              </span>
              {site.phone}
            </a>
            <a
              href={telLink}
              aria-label={`Call ${site.phone}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-soft sm:hidden"
            >
              <Phone className="h-5 w-5" fill="currentColor" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-ink transition hover:bg-brand-50 lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-8 w-8" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <Sidebar open={open} pathname={pathname} onClose={close} site={site} services={services} />
    </>
  );
}
