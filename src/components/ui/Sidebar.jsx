"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Home, Wrench, CalendarCheck, HelpCircle, Phone, Mail, ChevronRight, ChevronDown, Info, ImageIcon, BookOpen } from "lucide-react";
import Logo from "./Logo";
import { WhatsAppIcon, icons } from "./Icons";
import { navLinks, isActive, getPhones, getWhatsappLink, getMessage } from "@/lib/site-utils";

const linkIcons = {
  "/": Home,
  "/services": Wrench,
  "/amc-plans": CalendarCheck,
  "/about": Info,
  "/gallery": ImageIcon,
  "/blog": BookOpen,
  "/faqs": HelpCircle,
  "/contact": Phone,
};

// Slide-in menu for phones and tablets
export default function Sidebar({ open, pathname, onClose, site, services = [] }) {
  const closeButton = useRef(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  // while open: lock the page behind, close on Escape or when the screen gets wide
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const wide = window.matchMedia("(min-width: 1024px)");
    const onKey = (e) => e.key === "Escape" && onClose();
    const onWide = () => wide.matches && onClose();

    document.body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[70] lg:hidden ${open ? "" : "pointer-events-none"}`} inert={!open}>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`absolute inset-0 bg-brand-950/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute right-0 top-0 flex h-dvh w-[84%] max-w-[360px] flex-col overflow-y-auto rounded-l-[32px] bg-white shadow-2xl transition-[translate,visibility] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="relative flex items-center justify-between gap-3 overflow-hidden rounded-tl-[32px] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-5 py-5">
          <span aria-hidden="true" className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-brand-400/30 blur-2xl" />
          <div className="relative min-w-0 rounded-full shadow-[0_10px_24px_-10px_rgb(0_0_0/0.6)] ring-2 ring-white/30" onClick={onClose}>
            <Logo size="sm" logo={site.logo} />
          </div>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:rotate-90 hover:bg-white/25"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="space-y-2 px-4 py-5">
          {navLinks.map((l, i) => {
            const Icon = linkIcons[l.href] ?? ChevronRight;
            const current = isActive(pathname, l.href);
            const hasSub = l.href === "/services";
            return (
              <li
                key={l.href}
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
                className={`transition duration-500 motion-reduce:transition-none ${
                  open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
                }`}
              >
                <div
                  className={`flex items-stretch overflow-hidden rounded-2xl text-base font-bold transition ${
                    current
                      ? "bg-gradient-to-r from-brand-800 to-brand-600 text-white shadow-soft"
                      : "bg-white text-ink ring-1 ring-brand-100 active:bg-brand-50"
                  }`}
                >
                  <Link
                    href={l.href}
                    onClick={onClose}
                    aria-current={current ? "page" : undefined}
                    className="flex min-w-0 flex-1 items-center gap-3 p-2 pr-3"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        current ? "bg-white/20" : "bg-brand-50 text-brand-700"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex-1">{l.label}</span>
                    {!hasSub && <ChevronRight className="h-5 w-5 opacity-60" aria-hidden="true" />}
                  </Link>
                  {hasSub && (
                    <button
                      type="button"
                      onClick={() => setServicesOpen((v) => !v)}
                      aria-expanded={servicesOpen}
                      aria-label={servicesOpen ? "Hide services" : "Show services"}
                      className={`flex w-12 shrink-0 items-center justify-center border-l ${current ? "border-white/25" : "border-brand-100"}`}
                    >
                      <ChevronDown className={`h-5 w-5 transition ${servicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                  )}
                </div>

                {hasSub && (
                  <div className={`grid transition-all duration-300 ${servicesOpen ? "grid-rows-[1fr] pt-2" : "grid-rows-[0fr]"}`}>
                    <ul className="min-h-0 space-y-1 overflow-hidden pl-3">
                      {services.map((sv) => {
                        const SvIcon = icons[sv.icon];
                        return (
                          <li key={sv.slug}>
                            <Link
                              href={`/services/${sv.slug}`}
                              onClick={onClose}
                              tabIndex={servicesOpen ? 0 : -1}
                              className="flex items-center gap-3 rounded-xl bg-brand-50/70 px-3 py-2.5 text-sm font-bold text-ink active:bg-brand-100"
                            >
                              <SvIcon className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                              {sv.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-auto space-y-3 border-t border-brand-100 px-4 py-5">
          {getPhones(site).map(({ number, href }) => (
            <a
              key={number}
              href={href}
              onClick={onClose}
              className="shine flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-800 to-brand-600 py-3 text-sm font-extrabold text-white shadow-soft"
            >
              <Phone className="h-5 w-5" fill="currentColor" aria-hidden="true" /> Call {number}
            </a>
          ))}
          <a
            href={getWhatsappLink(site, getMessage(site, "book"))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-full bg-[#25d366] py-3 text-sm font-extrabold text-white shadow-soft"
          >
            <WhatsAppIcon className="h-5 w-5" /> Book on WhatsApp
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center justify-center gap-2 pt-1 text-sm font-bold text-brand-800"
          >
            <Mail className="h-4 w-4" aria-hidden="true" /> {site.email}
          </a>
        </div>
      </aside>
    </div>
  );
}
