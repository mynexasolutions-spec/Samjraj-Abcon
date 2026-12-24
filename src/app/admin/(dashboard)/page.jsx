import Link from "next/link";
import {
  CalendarDays,
  FileText,
  Image as ImageIcon,
  Images,
  Inbox,
  Plus,
  Shield,
  Star,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import { getDashboardData } from "@/lib/admin/data";
import SeoHealthPanel from "@/components/admin/SeoHealthPanel";

function formatDate(value, withTime = false) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  const date = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(d);
  if (!withTime) return date;
  const time = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(d);
  return `${date}, ${time}`;
}

const STATUS_STYLES = {
  new: "bg-orange-100 text-orange-800 ring-orange-200",
  contacted: "bg-blue-100 text-blue-800 ring-blue-200",
  closed: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  published: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  draft: "bg-slate-100 text-slate-700 ring-slate-200",
};

const STAT_CARDS = [
  { key: "newEnquiries", label: "New enquiries", href: "/admin/enquiries", icon: Inbox, tone: "bg-orange-50 text-orange-600 ring-orange-100", hint: "Awaiting follow-up" },
  { key: "totalEnquiries", label: "Total enquiries", href: "/admin/enquiries", icon: CalendarDays, tone: "bg-blue-50 text-blue-700 ring-blue-100", hint: "All time" },
  { key: "services", label: "Services", href: "/admin/services", icon: Wrench, tone: "bg-sky-50 text-sky-700 ring-sky-100", hint: "Service pages" },
  { key: "publishedPosts", label: "Published posts", href: "/admin/blog-posts", icon: FileText, tone: "bg-emerald-50 text-emerald-700 ring-emerald-100", hint: "Live on the blog" },
  { key: "draftPosts", label: "Draft posts", href: "/admin/blog-posts", icon: FileText, tone: "bg-slate-100 text-slate-600 ring-slate-200", hint: "Not yet published" },
  { key: "gallery", label: "Gallery items", href: "/admin/gallery", icon: Images, tone: "bg-violet-50 text-violet-700 ring-violet-100", hint: "Photos & videos" },
  { key: "testimonials", label: "Published reviews", href: "/admin/testimonials", icon: Star, tone: "bg-amber-50 text-amber-700 ring-amber-100", hint: "Shown on homepage" },
  { key: "faqs", label: "Published FAQs", href: "/admin/faqs", icon: Shield, tone: "bg-teal-50 text-teal-700 ring-teal-100", hint: "Help content" },
];

export default async function AdminDashboardPage() {
  const data = await getDashboardData();
  const { counts, recentEnquiries, recentPosts, seoRows = [], configured, error } = data;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-blue-600">Overview</p>
          <h1 className="mt-1 text-[26px] font-black tracking-tight text-slate-900 sm:text-[30px]">Dashboard</h1>
          <p className="mt-1 text-[13.5px] font-semibold text-slate-500">Manage website content, bookings and SEO from one place.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/services"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-[13px] font-extrabold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800"
          >
            <Plus className="h-4 w-4" />
            Manage services
          </Link>
          <Link
            href="/admin/blog-posts"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-extrabold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800"
          >
            <FileText className="h-4 w-4" />
            Write blog post
          </Link>
        </div>
      </div>

      {!configured && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-[13px] text-amber-900">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-extrabold">Database is not connected</p>
            <p className="mt-0.5 font-semibold text-amber-800">{error || "Check your Supabase environment variables in .env."}</p>
          </div>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.key}
              href={card.href}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12.5px] font-bold text-slate-500">{card.label}</p>
                  <p className="mt-1.5 text-[30px] font-black leading-none tracking-tight text-slate-900">{counts?.[card.key] ?? 0}</p>
                  <p className="mt-2 text-[11.5px] font-semibold text-slate-400">{card.hint}</p>
                </div>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${card.tone}`}>
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <SeoHealthPanel rows={seoRows} />

      <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-[15px] font-extrabold text-slate-900">Recent enquiries</h2>
              <p className="text-[12px] font-semibold text-slate-500">Latest booking requests from the contact form.</p>
            </div>
            <Link href="/admin/enquiries" className="inline-flex items-center gap-1 text-[12.5px] font-extrabold text-blue-700 hover:text-blue-900">
              View all
            </Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Inbox className="h-6 w-6" />
              </span>
              <p className="mt-3 text-[13.5px] font-extrabold text-slate-700">No enquiries yet</p>
              <p className="mt-1 max-w-xs text-[12.5px] font-semibold text-slate-500">New booking requests will appear here automatically.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentEnquiries.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3.5">
                        <p className="text-[13.5px] font-extrabold text-slate-900">{row.name}</p>
                        <p className="text-[12px] font-semibold text-slate-500">{row.phone}</p>
                      </td>
                      <td className="px-4 py-3.5 text-[13px] font-semibold text-slate-700">{row.service || "—"}</td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-extrabold capitalize ring-1 ${STATUS_STYLES[row.status] || STATUS_STYLES.draft}`}>
                          {row.status || "new"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right text-[12.5px] font-semibold text-slate-500">{formatDate(row.created_at, true)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="space-y-5">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[15px] font-extrabold text-slate-900">Quick actions</h2>
              <ImageIcon className="h-4 w-4 text-slate-400" />
            </div>
            <div className="mt-4 grid gap-2">
              {[
                { href: "/admin/hero-banners", label: "Update hero banners" },
                { href: "/admin/gallery", label: "Add gallery media" },
                { href: "/admin/site-settings", label: "Edit contact details" },
                { href: "/admin/seo-settings", label: "Tune page SEO" },
                { href: "/admin/homepage-sections", label: "Show/hide homepage sections" },
              ].map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-[13px] font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800"
                >
                  {action.label}
                </Link>
              ))}
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="text-[15px] font-extrabold text-slate-900">Recent articles</h2>
                <p className="text-[12px] font-semibold text-slate-500">Latest blog activity.</p>
              </div>
              <Link href="/admin/blog-posts" className="text-[12.5px] font-extrabold text-blue-700 hover:text-blue-900">
                Manage
              </Link>
            </div>
            {recentPosts.length === 0 ? (
              <p className="px-5 py-6 text-[12.5px] font-semibold text-slate-500">No blog posts yet. Write your first article to build organic traffic.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recentPosts.map((post) => (
                  <li key={post.id} className="flex items-start justify-between gap-3 px-5 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-extrabold text-slate-800">{post.title}</p>
                      <p className="mt-0.5 text-[11.5px] font-semibold text-slate-500">{formatDate(post.updated_at || post.published_at)}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-extrabold capitalize ring-1 ${STATUS_STYLES[post.status] || STATUS_STYLES.draft}`}>
                      {post.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
