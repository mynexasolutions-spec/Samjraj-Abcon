"use client";

import { useMemo } from "react";
import {
  CheckCircle2,
  CircleAlert,
  Search,
  Share2,
  Sparkles,
  TriangleAlert,
} from "lucide-react";
import { analyzeSeo } from "@/lib/seo-health";

const STATUS_TONE = {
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

const CHECK_TONE = {
  pass: { icon: CheckCircle2, className: "text-emerald-600" },
  warn: { icon: TriangleAlert, className: "text-amber-600" },
  fail: { icon: CircleAlert, className: "text-red-600" },
};

export default function SeoPreviewPanel({ entityKey, values }) {
  const report = useMemo(() => analyzeSeo(entityKey, values), [entityKey, values]);
  if (!report) return null;

  const { context, checks, score, status, statusLabel } = report;
  const tone = STATUS_TONE[status] || STATUS_TONE.warning;

  return (
    <section
      aria-labelledby="seo-preview-title"
      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Live SEO check
          </p>
          <h3 id="seo-preview-title" className="mt-0.5 text-[16px] font-black tracking-tight text-slate-900">
            Search &amp; social preview
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {!context.indexable && (
            <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10.5px] font-extrabold text-red-700 ring-1 ring-red-200">
              Noindex
            </span>
          )}
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-extrabold ring-1 ${tone.badge}`}>
            <span>{statusLabel}</span>
            <span className="tabular-nums">{score}/100</span>
          </span>
        </div>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="SEO health score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={score}>
        <div className={`h-full rounded-full transition-all duration-300 ${tone.bar}`} style={{ width: `${score}%` }} />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <ul className="space-y-2">
          {checks.map((check) => {
            const checkTone = CHECK_TONE[check.status] || CHECK_TONE.warn;
            const Icon = checkTone.icon;
            return (
              <li key={check.id} className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3 py-2">
                <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${checkTone.className}`} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[12px] font-extrabold text-slate-800">{check.label}</p>
                  <p className="text-[11.5px] font-semibold leading-5 text-slate-500">{check.message}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="space-y-3.5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="flex items-center gap-2 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-slate-500">
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              Google search preview
            </p>
            <div className="mt-3 rounded-xl border border-slate-100 bg-white p-3 sm:p-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-800 text-[12px] font-black text-white">
                  S
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[12px] font-bold text-slate-800">Samraj AC Service</p>
                  <p className="truncate text-[11.5px] font-medium text-slate-500">{context.displayUrl}</p>
                </div>
              </div>
              <p className="mt-2 text-[17px] font-semibold leading-[1.3] text-[#1a0dab]">
                {report.googleTitle}
              </p>
              <p className="mt-1 text-[12.5px] font-medium leading-5 text-slate-600">
                {report.googleDescription}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="flex items-center gap-2 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-slate-500">
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              Social share preview
            </p>
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative aspect-[1.91/1] overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600">
                {context.ogImageUrl ? (
                  <img
                    src={context.ogImageUrl}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : null}
                {!context.hasCustomImage && (
                  <span className="absolute bottom-2 left-2 rounded-full bg-slate-950/70 px-2 py-0.5 text-[10px] font-extrabold text-white backdrop-blur">
                    Default site image
                  </span>
                )}
              </div>
              <div className="p-3.5">
                <p className="truncate text-[10.5px] font-bold uppercase tracking-[0.08em] text-slate-500">
                  {context.displayUrl}
                </p>
                <p className="mt-1 line-clamp-2 text-[14px] font-extrabold leading-5 text-slate-900">
                  {report.socialTitle}
                </p>
                <p className="mt-1 line-clamp-2 text-[12px] font-semibold leading-5 text-slate-500">
                  {report.socialDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
