"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Play, X } from "lucide-react";

export default function GalleryGrid({ items = [] }) {
  const categories = useMemo(
    () => ["All", ...new Set(items.map((i) => i.category).filter(Boolean))],
    [items],
  );
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(null);

  const visible = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.category === filter)),
    [filter, items],
  );

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir) => setIndex((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, close, step]);

  if (!items.length) {
    return (
      <section className="mx-auto max-w-[1360px] px-4 py-16 text-center sm:px-6 lg:px-8">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
          <Camera className="h-8 w-8" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-heading text-2xl font-extrabold text-ink">Photos coming soon</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          We&apos;re adding photos from recent AC service visits. Call or WhatsApp for a quick look at our work.
        </p>
      </section>
    );
  }

  const active = index === null ? null : visible[index];

  return (
    <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {categories.length > 1 && (
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setFilter(c);
                setIndex(null);
              }}
              aria-pressed={filter === c}
              className={`rounded-full px-5 py-2 text-sm font-extrabold transition ${
                filter === c
                  ? "bg-gradient-to-r from-brand-700 to-brand-500 text-white shadow-soft"
                  : "bg-white text-ink ring-1 ring-brand-100 hover:bg-brand-50 hover:text-brand-700"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-100 text-left shadow-card ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1 hover:shadow-soft"
              aria-label={`Open ${item.mediaType === "video" ? "video" : "photo"}: ${item.title}`}
            >
              <img
                src={item.mediaType === "video" ? item.thumbnailUrl || "/images/pages/amc-technician-v2.webp" : item.url}
                alt={item.altText || item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/10 to-transparent opacity-80 transition group-hover:opacity-95" />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-md">
                {item.mediaType === "video" ? <Play className="h-4 w-4" fill="currentColor" aria-hidden="true" /> : <Camera className="h-4 w-4" aria-hidden="true" />}
              </span>
              <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <span className="block font-heading text-sm font-extrabold leading-snug text-white sm:text-base">{item.title}</span>
                {item.category && <span className="mt-1 inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide text-white backdrop-blur">{item.category}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[100] flex flex-col bg-brand-950/95 backdrop-blur"
          onClick={close}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 text-white sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-heading text-base font-extrabold sm:text-lg">{active.title}</p>
              <p className="text-xs text-brand-100/80">
                {index + 1} / {visible.length}
                {active.category ? ` · ${active.category}` : ""}
              </p>
            </div>
            <button type="button" onClick={close} aria-label="Close gallery" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white hover:text-brand-900">
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16" onClick={(e) => e.stopPropagation()}>
            {visible.length > 1 && (
              <button type="button" onClick={() => step(-1)} aria-label="Previous item" className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white hover:text-brand-900 sm:left-4">
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}

            {active.mediaType === "video" ? (
              <video key={active.id} src={active.url} poster={active.thumbnailUrl || undefined} controls autoPlay playsInline className="max-h-[75vh] max-w-full rounded-2xl shadow-2xl ring-1 ring-white/20" />
            ) : (
              <img key={active.id} src={active.url} alt={active.altText || active.title} className="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/20" />
            )}

            {visible.length > 1 && (
              <button type="button" onClick={() => step(1)} aria-label="Next item" className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white hover:text-brand-900 sm:right-4">
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
          </div>

          {active.description && (
            <p className="mx-auto max-w-3xl px-6 pb-6 text-center text-sm text-brand-100" onClick={(e) => e.stopPropagation()}>
              {active.description}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
