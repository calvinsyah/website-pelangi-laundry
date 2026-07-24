import { Target, Compass, Check } from "lucide-react";
import { copy, type Lang } from "../data/content";

export function VisionMission({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* VISION */}
      <div className="reveal relative overflow-hidden rounded-3xl border border-brand-200/70 bg-gradient-to-br from-brand-700 via-brand-600 to-slate-900 p-7 text-white shadow-xl shadow-brand-900/15 sm:p-9">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-300/25 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
              <Compass className="h-6 w-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-100">
              {t.visiLabel}
            </span>
          </div>
          <p className="mt-5 font-display text-xl font-bold leading-snug sm:text-2xl">
            {t.visi}
          </p>
        </div>
      </div>

      {/* MISSION */}
      <div className="reveal relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-300/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-900/20">
              <Target className="h-6 w-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
              {t.misiLabel}
            </span>
          </div>
          <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
            {t.misi}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            {t.misiPoints.map((m) => (
              <div
                key={m.id}
                className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2"
              >
                <Check className="h-4 w-4 shrink-0 text-brand-600" />
                <span className="text-sm font-semibold text-slate-700">
                  {m[lang]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
