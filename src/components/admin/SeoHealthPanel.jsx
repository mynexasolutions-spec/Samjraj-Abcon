import Link from "next/link";
import { CheckCircle2, Search, TriangleAlert } from "lucide-react";
import { analyzeSeo } from "@/lib/seo-health";

const TONE = {
  good: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    bar: "bg-emerald-500",
    text: "text-emerald-700",
  },
  warning: {
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    bar: "bg-amber-500",
    text: "text-amber-700",
  },
  poor: {
    badge: "bg-red-50 text-red-700 ring-red-200",
    bar: "bg-red-500",
    text: "text-red-700",
  },
};

export default function SeoHealthPanel({ rows = [] }) {
  const reports = rows
    .map((row) => ({ row, report: analyzeSeo("seo-settings", row) }))
    .filter((item) => item.report)
    .sort((a, b) => a.report.score - b.report.score);
  const overall = reports.length
    ? Math.round(reports.reduce((sum, item) => sum + item.report.score, 0) / reports.length)
    : 0;
  const overallStatus = overall >= 85 ? "good" : overall >= 60 ? "warning" : "poor";
  const overallTone = TONE[overallStatus];
  const attention = reports.filter((item) => item.report.issues.length > 0).length;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-100">
            <Search className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-[15px] font-extrabold text-slate-900">SEO health</h2>
            <p className="mt-0.5 text-[12px] font-semibold text-slate-500">
              {reports.length
                ? `${attention} of ${reports.length} pages ${attention === 1 ? "has" : "have"} checks to improve.`
                : "Add page SEO settings to see search-readiness scores."}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          {reports.length > 0 && (
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5">
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-slate-500">Average</span>
              <span className={`rounded-lg px-2 py-0.5 text-[13px] font-black tabular-nums ring-1 ${overallTone.badge}`}>
                {overall}/100
              </span>
            </div>
          )}
          <Link
            href="/admin/seo-settings"
            className="inline-flex items-center gap-1 text-[12.5px] font-extrabold text-blue-700 hover:text-blue-900"
          >
            Manage SEO
          </Link>
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Search className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mt-3 text-[13.5px] font-extrabold text-slate-700">No SEO settings found</p>
          <p className="mt-1 max-w-sm text-[12.5px] font-semibold text-slate-500">
            Add page-level titles, descriptions and social previews in SEO Settings to start tracking health.
          </p>
          <Link
            href="/admin/seo-settings"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-[12.5px] font-extrabold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800"
          >
            Open SEO Settings
          </Link>
        </div>
      ) : (
        <ul className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-4">
          {reports.map(({ row, report }) => {
            const tone = TONE[report.status] || TONE.warning;
            const issue = report.issues[0];
            return (
              <li key={row.page_key || row.id || row.page_label}>
                <Link
                  href="/admin/seo-settings"
                  className="group flex h-full flex-col rounded-xl border border-slate-200/80 bg-slate-50/40 p-3.5 transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-extrabold text-slate-900">{row.page_label || row.page_key}</p>
                      <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-500">{row.path || "/"}</p>
                    </div>
                    <span className={`shrink-0 rounded-lg px-2 py-0.5 text-[11.5px] font-black tabular-nums ring-1 ${tone.badge}`}>
                      {report.score}
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                    <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${report.score}%` }} />
                  </div>
                  <p className="mt-2.5 flex flex-1 items-start gap-1.5 text-[11.5px] font-semibold leading-5 text-slate-500">
                    {issue ? (
                      <>
                        <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                        <span className="line-clamp-2">{issue.message}</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span className="text-emerald-700">All key SEO checks passed.</span>
                      </>
                    )}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
