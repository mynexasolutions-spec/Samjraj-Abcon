import { Check, CircleCheck, Leaf } from "lucide-react";
import SmartImage from "./ui/SmartImage";
import { images } from "@/data/images";

export default function WhyChoose({ reasons = [], section }) {
  const img = images.whyChoose;
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-[1360px] items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <div data-reveal="left">
          <h2 className="font-heading text-[1.75rem] font-extrabold leading-tight text-ink sm:text-4xl">
            {section?.title || "Why Choose"} <span className="text-brand-700">{section?.highlight || "Samraj AC Service?"}</span>
          </h2>
          <ul className="mt-6 space-y-3.5">
            {reasons.map((r) => (
              <li key={r.id || r.text} className="flex items-center gap-3 text-base font-semibold text-ink/90 sm:text-lg">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-white">
                  <Check className="h-4 w-4" strokeWidth={3.5} aria-hidden="true" />
                </span>
                {r.text}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="right" className="relative mx-auto w-full max-w-[640px]">
          <div className={`relative ${img.cutout || !img.src ? "aspect-[16/11]" : "aspect-[1672/941] overflow-hidden rounded-[28px]"}`}>
            <SmartImage image={img} sizes="(max-width: 1024px) 100vw, 640px" />
            {!img.src && <Leaf aria-hidden="true" className="absolute bottom-6 left-6 h-16 w-16 text-emerald-400/70" />}
          </div>
          {!img.badgeInImage && (
            <div className="anim-pop absolute -bottom-4 left-0 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-brand-900 p-3 text-center text-white shadow-[0_20px_40px_-12px_rgb(10_42_107/0.6)] ring-[6px] ring-white sm:left-2 sm:h-36 sm:w-36 lg:-left-6">
              <CircleCheck className="h-9 w-9" fill="white" stroke="#1257cf" strokeWidth={2.5} aria-hidden="true" />
              <p className="mt-1 text-xs font-bold leading-tight sm:text-sm">
                Trusted
                <br />
                AC Service in
                <br />
                Mumbai
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
