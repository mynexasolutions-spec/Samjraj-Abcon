"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Clock, Search } from "lucide-react";

const FALLBACK_IMAGE = "/images/pages/happy-family.webp";

const formatDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export default function BlogList({ posts = [], categories = [] }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const inCategory = category === "all" || p.category?.slug === category;
      const inQuery = !q || [p.title, p.excerpt, ...(p.tags || [])].some((t) => (t || "").toLowerCase().includes(q));
      return inCategory && inQuery;
    });
  }, [posts, category, query]);

  if (!posts.length) {
    return (
      <section className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-xl rounded-[28px] bg-gradient-to-b from-brand-50 to-white p-10 text-center shadow-card ring-1 ring-brand-100">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-soft">
            <BookOpen className="h-8 w-8" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-heading text-2xl font-black text-ink">AC care guides are on the way</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            We&apos;re writing practical tips on AC servicing, gas filling, common repairs and seasonal care. In the meantime, our team is a call or WhatsApp away.
          </p>
          <Link href="/contact#book" className="shine mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-700 to-brand-500 px-7 py-3 text-sm font-extrabold text-white shadow-soft">
            Book a Service <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={`rounded-full px-4 py-2 text-sm font-extrabold transition ${
              category === "all" ? "bg-gradient-to-r from-brand-700 to-brand-500 text-white shadow-soft" : "bg-white text-ink ring-1 ring-brand-100 hover:bg-brand-50"
            }`}
          >
            All Posts
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.slug)}
              aria-pressed={category === c.slug}
              className={`rounded-full px-4 py-2 text-sm font-extrabold transition ${
                category === c.slug ? "bg-gradient-to-r from-brand-700 to-brand-500 text-white shadow-soft" : "bg-white text-ink ring-1 ring-brand-100 hover:bg-brand-50"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:max-w-xs">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-500" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="w-full rounded-full border border-brand-100 bg-white py-3 pl-11 pr-4 text-sm font-semibold text-ink outline-none transition placeholder:text-ink/40 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl bg-brand-50 p-10 text-center ring-1 ring-brand-100">
          <p className="font-heading text-xl font-extrabold text-ink">No articles match your search</p>
          <p className="mt-1 text-sm text-muted">Try a different category or keyword.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="mt-4 rounded-full bg-brand-700 px-5 py-2 text-sm font-extrabold text-white"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filtered.map((post) => (
            <li key={post.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_54px_-24px_rgb(10_42_107/0.5)]">
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-brand-100">
                  <Image
                    src={post.coverImage?.src || FALLBACK_IMAGE}
                    alt={post.coverImage?.alt || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  {post.category && (
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-brand-800 shadow-md backdrop-blur">
                      {post.category.name}
                    </span>
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold text-muted">
                    {formatDate(post.publishedAt) && (
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4 text-brand-500" aria-hidden="true" /> {formatDate(post.publishedAt)}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-brand-500" aria-hidden="true" /> {post.readingMinutes} min read
                    </span>
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-extrabold leading-snug text-ink transition group-hover:text-brand-700">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  {post.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>}
                  <Link href={`/blog/${post.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-extrabold text-brand-700 transition group-hover:gap-2.5">
                    Read article <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
