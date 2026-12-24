"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  CalendarDays,
  Check,
  CircleHelp,
  Cog,
  ExternalLink,
  FileText,
  Folder,
  Image as ImageIcon,
  Images,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  Link2,
  ListChecks,
  LogOut,
  Menu,
  Search,
  Settings,
  Shield,
  Sparkles,
  Star,
  TriangleAlert,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { logoutAction } from "@/app/admin/actions";

const ICONS = {
  dashboard: LayoutDashboard,
  inbox: Inbox,
  image: ImageIcon,
  layout: LayoutTemplate,
  wrench: Wrench,
  help: CircleHelp,
  star: Star,
  images: Images,
  file: FileText,
  folder: Folder,
  sparkles: Sparkles,
  award: Award,
  check: Check,
  calendar: CalendarDays,
  shield: Shield,
  gear: Cog,
  list: ListChecks,
  alert: TriangleAlert,
  users: Users,
  settings: Settings,
  link: Link2,
  search: Search,
};

function isActive(pathname, href) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminShell({ nav, user, newEnquiries = 0, children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const flatItems = nav.flatMap((g) => g.items);
  const current = flatItems.find((item) => isActive(pathname, item.href));
  const initials = (user?.fullName || user?.email || "A").trim().slice(0, 1).toUpperCase();

  return (
    <div className="admin-root min-h-screen bg-[#f4f7fc] text-[14px] leading-6 text-slate-800">
      <a
        href="#admin-main"
        className="sr-only z-[80] rounded-xl bg-brand-800 px-4 py-2 text-[13px] font-extrabold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-slate-950/45 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        aria-label="Admin sidebar"
        className={`fixed inset-y-0 left-0 z-40 flex w-[276px] flex-col border-r border-slate-200/80 bg-white shadow-[18px_0_45px_-32px_rgb(10_42_107/0.35)] transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <Link href="/admin" className="flex min-w-0 items-center gap-3">
            <Image
              src="/images/logo-v5.webp"
              alt=""
              width={512}
              height={512}
              priority
              className="h-10 w-10 shrink-0 rounded-2xl object-contain shadow-sm shadow-brand-900/15"
            />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[15px] font-black tracking-tight text-slate-900">Samraj AC Service</span>
              <span className="mt-0.5 block text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-brand-700">
                Admin workspace
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Admin navigation">
          {nav.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">{group.label}</p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = ICONS[item.icon] || FileText;
                  const active = isActive(pathname, item.href);
                  const count = item.badgeKey === "newEnquiries" ? newEnquiries : 0;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-extrabold transition ${
                          active
                            ? "bg-brand-50 text-brand-900 shadow-[inset_0_0_0_1px_var(--color-brand-100)]"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-brand-600"
                          />
                        )}
                        <Icon
                          className={`h-[18px] w-[18px] shrink-0 transition ${
                            active ? "text-brand-700" : "text-slate-400 group-hover:text-brand-700"
                          }`}
                        />
                        <span className="flex-1 truncate">{item.label}</span>
                        {count > 0 && (
                          <span className="min-w-[22px] rounded-full bg-orange-500 px-1.5 py-0.5 text-center text-[10.5px] font-black leading-4 text-white shadow-sm">
                            {count > 99 ? "99+" : count}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="shrink-0 space-y-2.5 border-t border-slate-100 p-3.5">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl bg-brand-50 px-3.5 py-2.5 text-[12.5px] font-extrabold text-brand-800 ring-1 ring-brand-100 transition hover:bg-brand-100"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="h-4 w-4" />
              View live website
            </span>
          </a>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-brand-800 text-[13px] font-black text-white shadow-sm">
              {initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-extrabold text-slate-900">{user?.fullName || "Administrator"}</p>
              <p className="truncate text-[10.5px] font-semibold text-slate-500">{user?.email}</p>
            </div>
            <form action={logoutAction}>
              <button
                type="submit"
                title="Sign out"
                aria-label="Sign out"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col lg:pl-[276px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between gap-4 border-b border-slate-200/70 bg-white/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-800 lg:hidden"
              aria-label="Open navigation"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="hidden text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-400 sm:block">
                Admin workspace
              </p>
              <p className="truncate text-[14px] font-black text-slate-900">{current?.label || "Dashboard"}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[12.5px] font-extrabold text-slate-700 shadow-sm transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-800 sm:flex"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View site
            </a>
            <div className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 shadow-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-brand-800 text-[12px] font-black text-white">
                {initials}
              </span>
              <span className="hidden max-w-[140px] truncate text-[12px] font-extrabold text-slate-700 md:block">
                {user?.fullName || "Administrator"}
              </span>
            </div>
          </div>
        </header>

        <main id="admin-main" className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
