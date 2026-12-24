import { icons } from "./ui/Icons";

export default function Highlights({ items = [] }) {
  if (!items.length) return null;
  return (
    <section aria-label="Why customers pick us" className="relative z-20 mx-auto w-full max-w-[1360px] shrink-0 px-3 pb-2 pt-1 sm:px-6 sm:pb-4 lg:-mt-32 lg:px-8 lg:py-0">
      <ul className="grid grid-cols-2 rounded-[22px] border border-white bg-white/95 px-2 shadow-[0_24px_50px_-20px_rgb(10_42_107/0.35)] ring-1 ring-brand-100 backdrop-blur-md lg:grid-cols-4 lg:divide-x lg:divide-brand-100 lg:rounded-[24px] lg:p-4">
        {items.map(({ id, icon, title, text }, i) => {
          const Icon = icons[icon] || icons.zap;
          return (
            <li
              key={id || title}
              className={`group flex items-center gap-2.5 px-1.5 py-2.5 sm:justify-center sm:gap-3 sm:px-3 lg:border-b-0 lg:border-r-0 lg:py-2 ${
                i % 2 === 0 ? "border-r border-brand-100" : ""
              } ${i < 2 ? "border-b border-brand-100" : ""}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition group-hover:scale-110 sm:h-12 sm:w-12">
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <p className="min-w-0 font-heading text-[0.82rem] font-bold leading-tight text-ink sm:text-base sm:leading-snug xl:whitespace-nowrap">
                {title}
                <br />
                <span className="font-semibold text-ink/80">{text}</span>
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
