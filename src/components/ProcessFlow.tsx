import { copy, type Lang } from "../data/content";
import { cn } from "../utils/cn";

export function ProcessFlow({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <div className="relative">
      {/* Connecting line (desktop) */}
      <div className="pointer-events-none absolute left-0 right-0 top-9 hidden h-0.5 bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 lg:block" />

      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
        {t.processSteps.map((step, i) => (
          <li
            key={step.title}
            className="reveal relative"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="relative z-10 mb-4 flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-brand-200 bg-white shadow-md shadow-brand-900/5">
                <span className="font-display text-2xl font-extrabold text-brand-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "absolute -right-1 -top-1 h-3 w-3 rounded-full",
                    i % 2 === 0 ? "bg-accent-400" : "bg-brand-400"
                  )}
                />
              </div>
              <h3 className="font-display text-base font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {step.desc}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
