import Image from "next/image";
import Link from "next/link";
import { Droplets, ThermometerSun, Volume2, Wind, Wrench } from "lucide-react";
import SectionTitle from "./ui/SectionTitle";
import { getSymptoms } from "@/lib/queries";

const looks = [
  { icon: Droplets, bar: "bg-sky-500", chip: "bg-sky-50 text-sky-700 ring-sky-200", tag: "bg-sky-600" },
  { icon: ThermometerSun, bar: "bg-orange-500", chip: "bg-orange-50 text-orange-700 ring-orange-200", tag: "bg-orange-500" },
  { icon: Volume2, bar: "bg-violet-500", chip: "bg-violet-50 text-violet-700 ring-violet-200", tag: "bg-violet-600" },
  { icon: Wind, bar: "bg-emerald-500", chip: "bg-emerald-50 text-emerald-700 ring-emerald-200", tag: "bg-emerald-600" },
];

export default async function Symptoms() {
  const symptoms = await getSymptoms();
  if (!symptoms.length) return null;
  return (
    <section className="bg-gradient-to-b from-brand-50/70 via-white to-white">
      <div className="mx-auto max-w-[1360px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionTitle title="Facing Any of" highlight="These Problems?" subtitle="Tap a problem to see how we fix it." />

        <ul className="mt-12 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {symptoms.map((s, i) => {
            const look = looks[i % looks.length];
            const Icon = look.icon;
            return (
              <li key={s.id || s.title}>
                <Link
                  href={s.slug ? `/services/${s.slug}` : "/services"}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_18px_40px_-24px_rgb(10_42_107/0.45)] ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_52px_-24px_rgb(10_42_107/0.55)] hover:ring-brand-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="relative aspect-square overflow-hidden">
                    {s.image?.src ? (
                      <Image
                        src={s.image.src}
                        alt={s.image.alt || s.title}
                        fill
                        sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 400px"
                        quality={90}
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-brand-100 via-brand-50 to-white" />
                    )}
                    <span className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-lg ${look.tag}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" /> Problem {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className={`h-1.5 ${look.bar}`} aria-hidden="true" />

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-heading text-xl font-black leading-tight text-ink">{s.title}</h3>
                    <p className="mt-1.5 min-h-[2.75em] text-base leading-snug text-muted">{s.text}</p>

                    <div className={`mt-4 flex items-center gap-3 rounded-2xl p-3 ring-1 ${look.chip}`}>
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white ${look.tag}`}>
                        <Wrench className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="min-w-0 leading-tight">
                        <span className="block text-xs font-bold uppercase tracking-[0.12em] opacity-80">Fixed by</span>
                        <span className="mt-0.5 block text-sm font-extrabold">{s.slug ? "Our AC service" : "Samraj AC Service"}</span>
                      </p>
                    </div>

                    <div className="mt-auto pt-5">
                      <span className="inline-flex items-center rounded-full bg-brand-50 px-6 py-2.5 text-base font-extrabold text-brand-700 ring-1 ring-brand-100 transition group-hover:bg-brand-700 group-hover:text-white group-hover:ring-brand-700">
                        See how we fix it
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
