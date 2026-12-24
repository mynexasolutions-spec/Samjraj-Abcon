import { Star } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";

export default function Testimonials({ items = [], section }) {
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionTitle
        title={section?.title || "What Our"}
        highlight={section?.highlight || "Customers Say"}
        subtitle={section?.subtitle || "Real feedback from homes and offices we serve."}
      />
      <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <li key={t.id} className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-card ring-1 ring-brand-100">
            <div className="flex items-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-amber-400 text-amber-400" : "text-brand-200"}`} aria-hidden="true" />
              ))}
            </div>
            <p className="mt-4 flex-1 text-base leading-relaxed text-ink/90">“{t.text}”</p>
            <div className="mt-5 flex items-center gap-3 border-t border-brand-100 pt-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 font-heading text-base font-black text-white">
                {(t.name || "C").charAt(0).toUpperCase()}
              </span>
              <div>
                <p className="font-heading text-base font-extrabold text-ink">{t.name}</p>
                {t.location && <p className="text-xs font-semibold text-muted">{t.location}</p>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
