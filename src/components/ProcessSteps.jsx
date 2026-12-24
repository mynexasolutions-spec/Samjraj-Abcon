import Image from "next/image";
import SectionTitle from "./ui/SectionTitle";
import { getProcessSteps } from "@/lib/queries";

export default async function ProcessSteps({ title = "How It", highlight = "Works", subtitle = "Booking an AC service takes less than a minute." }) {
  const steps = await getProcessSteps();
  if (!steps.length) return null;
  return (
    <section className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionTitle title={title} highlight={highlight} subtitle={subtitle} />

      <div className="relative mt-12">
        <ol className="relative grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.id || step.title} className="group">
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_18px_40px_-22px_rgb(10_42_107/0.5)] ring-1 ring-brand-100">
                  {step.image?.src ? (
                    <Image
                      src={step.image.src}
                      alt={step.image.alt || step.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      quality={90}
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-brand-100 via-brand-50 to-white" />
                  )}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-950/45 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-700 shadow-md">
                    Step {i + 1}
                  </span>
                </div>
                <span className="absolute -bottom-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 font-heading text-lg font-black text-white shadow-[0_12px_24px_-8px_rgb(13_71_176/0.9)] ring-4 ring-white transition group-hover:scale-110">
                  {i + 1}
                </span>
              </div>

              <div className="px-2 pt-10 text-center">
                <h3 className="font-heading text-xl font-extrabold text-ink">{step.title}</h3>
                <p className="mx-auto mt-1.5 max-w-[16rem] text-sm leading-snug text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
