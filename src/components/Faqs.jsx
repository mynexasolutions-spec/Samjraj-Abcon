import Link from "next/link";
import { ChevronDown } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import FaqLangToggle from "./ui/FaqLangToggle";

// Native <details> accordion: works without JavaScript; one `name` per list keeps one answer open at a time
export function FaqList({ items = [], name = "faq", firstOpen = true }) {
  return (
    <div className="space-y-3.5">
      {items.map((f, i) => {
        const q = f.q || f.question_hi || f.question_en || "";
        const a = f.a || f.answer_hi || f.answer_en || "";
        const qEn = f.qEn || f.question_en || q;
        const aEn = f.aEn || f.answer_en || a;
        return (
          <details
            key={f.id ?? q}
            name={name}
            open={firstOpen && i === 0}
            className="group overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-brand-100 transition open:shadow-soft open:ring-brand-300"
          >
            <summary className="flex cursor-pointer items-center gap-3.5 px-4 py-[1.15rem] transition group-open:bg-brand-50 hover:bg-brand-50/60 sm:px-6 sm:py-[1.4rem]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 font-heading text-sm font-black text-white shadow-[0_6px_14px_-6px_rgb(18_87_207/0.8)]">
                Q
              </span>
              <span className="flex-1 font-heading text-base font-extrabold text-ink sm:text-lg">
                <span lang="en" className="faq-en">{qEn}</span>
                <span lang="hi-Latn" className="faq-hi">{q}</span>
              </span>
              <ChevronDown className="h-5 w-5 shrink-0 text-brand-700 transition group-open:rotate-180" strokeWidth={2.5} aria-hidden="true" />
            </summary>
            <div className="flex items-start gap-3.5 px-4 pb-5 pt-3.5 sm:px-6 sm:pb-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 font-heading text-sm font-black text-brand-700">
                A
              </span>
              <p className="pt-1.5 text-sm leading-relaxed text-ink/80 sm:text-base">
                <span lang="en" className="faq-en">{aEn}</span>
                <span lang="hi-Latn" className="faq-hi">{a}</span>
              </p>
            </div>
          </details>
        );
      })}
    </div>
  );
}

export default function Faqs({
  items = [],
  title = "Frequently Asked",
  highlight = "Questions",
  subtitle = "Quick answers to common queries.",
  showAll = true,
}) {
  if (!items.length) return null;
  return (
    <section id="faqs" className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionTitle title={title} highlight={highlight} subtitle={subtitle} />
      <div data-reveal="up" className="mt-8">
        <FaqLangToggle className="mb-5" />
        <FaqList items={items} />
        {showAll && (
          <div className="mt-6 text-center">
            <Link href="/faqs" className="group inline-flex items-center gap-2 font-extrabold text-brand-700 hover:text-brand-900">
              View all FAQs
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
