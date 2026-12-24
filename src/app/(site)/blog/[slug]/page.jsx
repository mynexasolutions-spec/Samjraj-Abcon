import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, ChevronRight, Clock, Home, Phone, Tag } from "lucide-react";
import BookCta from "@/components/BookCta";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { getBlogPostBySlug, getBlogPosts, getSiteConfig } from "@/lib/queries";
import { blogPostingJsonLd, buildBlogMetadata, jsonLdString } from "@/lib/seo";
import { getMessage, getTelLink, getWhatsappLink } from "@/lib/site-utils";

const FALLBACK_IMAGE = "/images/pages/happy-family.webp";

const allowedTags = [
  "h2", "h3", "h4", "p", "br", "hr", "strong", "b", "em", "i", "u", "s", "blockquote",
  "ul", "ol", "li", "a", "img", "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td", "code", "pre",
];

const cleanHtml = (html) =>
  sanitizeHtml(html || "", {
    allowedTags,
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
    },
  });

const formatDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
};

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [post, site] = await Promise.all([getBlogPostBySlug(slug), getSiteConfig()]);
  if (!post) return { title: "Article not found" };
  return buildBlogMetadata(post, site);
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const [post, site, allPosts] = await Promise.all([getBlogPostBySlug(slug), getSiteConfig(), getBlogPosts()]);
  if (!post) notFound();

  const recent = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const content = cleanHtml(post.contentHtml);
  const whatsappUrl = getWhatsappLink(site, getMessage(site, "book"));
  const telLink = getTelLink(site);
  const jsonLd = blogPostingJsonLd(post, site);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_75%_20%,#ffffff_0%,#eaf3ff_50%,#d6e8fd_100%)]">
        <span aria-hidden="true" className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/70 blur-3xl" />
        <div className="relative mx-auto max-w-[1360px] px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-10 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-card ring-1 ring-brand-100">
              <li className="flex items-center gap-1.5">
                <Home className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <Link href="/" className="transition hover:text-brand-700">Home</Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="h-4 w-4 text-brand-400" aria-hidden="true" />
                <Link href="/blog" className="transition hover:text-brand-700">Blog</Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="h-4 w-4 text-brand-400" aria-hidden="true" />
                <span aria-current="page" className="line-clamp-1 max-w-[12rem] text-brand-800 sm:max-w-xs">{post.title}</span>
              </li>
            </ol>
          </nav>

          <div className="mx-auto mt-8 max-w-3xl text-center">
            {post.category && (
              <Link href="/blog" className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-200">
                <BookOpen className="h-4 w-4" aria-hidden="true" /> {post.category.name}
              </Link>
            )}
            <h1 className="mt-4 text-balance font-heading text-[1.8rem] font-black leading-[1.15] text-brand-950 sm:text-4xl lg:text-[2.9rem]">
              {post.title}
            </h1>
            {post.excerpt && <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{post.excerpt}</p>}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-bold text-muted">
              {formatDate(post.publishedAt) && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-brand-500" aria-hidden="true" /> {formatDate(post.publishedAt)}
                </span>
              )}
              {post.authorName && <span>By {post.authorName}</span>}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-brand-500" aria-hidden="true" /> {post.readingMinutes} min read
              </span>
            </div>
          </div>

          <div className="relative mx-auto mt-8 aspect-[16/9] max-w-4xl overflow-hidden rounded-[28px] bg-brand-100 shadow-[0_30px_60px_-25px_rgb(10_42_107/0.5)] ring-1 ring-brand-100">
            <Image
              src={post.coverImage?.src || FALLBACK_IMAGE}
              alt={post.coverImage?.alt || post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              quality={90}
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            <div className="blog-content" dangerouslySetInnerHTML={{ __html: content }} />

            {post.tags?.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-brand-100 pt-6">
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ink">
                  <Tag className="h-4 w-4 text-brand-600" aria-hidden="true" /> Tags:
                </span>
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-800 ring-1 ring-brand-100">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-50 p-5 ring-1 ring-brand-100">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-800 transition hover:gap-3">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all articles
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-extrabold text-white shadow-soft">
                <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
              </a>
            </div>
          </article>

          <aside className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 p-6 text-white shadow-soft">
              <span aria-hidden="true" className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
              <p className="relative text-xs font-extrabold uppercase tracking-[0.2em] text-brand-200">Need a hand?</p>
              <h2 className="relative mt-2 font-heading text-2xl font-extrabold leading-tight">Book an AC technician today</h2>
              <p className="relative mt-2 text-sm text-brand-100">Same-day visits in {site.address.area} and nearby areas.</p>
              <div className="relative mt-5 flex flex-col gap-2.5">
                <a href={telLink} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-brand-800 transition hover:-translate-y-0.5">
                  <Phone className="h-4 w-4" fill="currentColor" aria-hidden="true" /> +91 {site.phone}
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
                </a>
              </div>
            </div>

            {recent.length > 0 && (
              <div className="rounded-[28px] bg-white p-5 shadow-card ring-1 ring-brand-100">
                <h2 className="font-heading text-lg font-extrabold text-ink">Recent articles</h2>
                <ul className="mt-4 space-y-4">
                  {recent.map((p) => (
                    <li key={p.id}>
                      <Link href={`/blog/${p.slug}`} className="group flex gap-3">
                        <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-100">
                          <Image src={p.coverImage?.src || FALLBACK_IMAGE} alt={p.coverImage?.alt || p.title} fill sizes="80px" className="object-cover transition group-hover:scale-105" />
                        </span>
                        <span className="min-w-0">
                          <span className="line-clamp-2 font-heading text-sm font-extrabold leading-snug text-ink transition group-hover:text-brand-700">{p.title}</span>
                          <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-muted">
                            Read <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <BookCta />
    </>
  );
}
