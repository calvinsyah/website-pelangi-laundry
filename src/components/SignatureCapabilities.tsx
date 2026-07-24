import { Beaker, Droplets, CheckCircle2, Sparkles, ShieldCheck } from "lucide-react";
import { copy, type Lang } from "../data/content";

export function SignatureCapabilities({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const spotting = t.signature.spotting;
  const diversey = t.signature.diversey;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* SPOTTING */}
      <article className="reveal group hover:shadow-brand-900/10 relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-9">
        <div className="bg-brand-100/50 group-hover:bg-brand-200/60 pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full blur-3xl transition" />
        <div className="bg-accent-200/25 pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="from-brand-500 to-brand-700 shadow-brand-900/20 relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg">
              <Droplets className="h-6 w-6" />
              <span className="bg-accent-400 absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-black text-slate-900">
                01
              </span>
            </div>
            <span className="bg-brand-50 text-brand-700 rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase">
              {spotting.tag}
            </span>
          </div>

          <h3 className="font-display mt-5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            {spotting.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {spotting.desc}
          </p>

          <ul className="mt-6 space-y-2.5">
            {spotting.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <CheckCircle2 className="text-brand-600 mt-0.5 h-4 w-4 shrink-0" />
                <span className="text-sm font-medium text-slate-700">{p}</span>
              </li>
            ))}
          </ul>

          <div className="border-brand-100 bg-brand-50/60 mt-6 flex items-center gap-2 rounded-2xl border px-4 py-3">
            <Sparkles className="text-brand-600 h-4 w-4 shrink-0" />
            <p className="text-brand-900 text-sm font-semibold">{spotting.outcome}</p>
          </div>
        </div>
      </article>

      {/* DIVERSEY */}
      <article className="reveal group to-brand-950 relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 p-7 text-white shadow-xl shadow-slate-900/20 transition hover:-translate-y-1 hover:shadow-2xl sm:p-9">
        <div className="bg-brand-500/25 group-hover:bg-brand-500/40 pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full blur-3xl transition" />
        <div className="bg-accent-400/15 pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full blur-3xl" />
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-30" />

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="text-brand-700 relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg">
              <Beaker className="h-6 w-6" />
              <span className="bg-accent-400 absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-black text-slate-900">
                02
              </span>
            </div>
            <span className="text-brand-100 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase backdrop-blur">
              {diversey.tag}
            </span>
            {/* Original badge */}
            <span className="bg-accent-400 ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black tracking-wider text-slate-900 uppercase">
              <ShieldCheck className="h-3 w-3" />
              100% Original
            </span>
          </div>

          <h3 className="font-display mt-5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            {diversey.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {diversey.desc}
          </p>

          <ul className="mt-6 space-y-2.5">
            {diversey.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <CheckCircle2 className="text-brand-300 mt-0.5 h-4 w-4 shrink-0" />
                <span className="text-sm font-medium text-slate-200">{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur">
            <Sparkles className="text-accent-400 h-4 w-4 shrink-0" />
            <p className="text-sm font-semibold text-white">{diversey.outcome}</p>
          </div>

          {/* Diversey pill / brand mention */}
          <div className="mt-5 flex items-center gap-2 text-[11px] font-medium text-slate-400">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur">
              <span className="bg-brand-400 h-1.5 w-1.5 rounded-full" />
              Powered by Diversey® Chemicals
            </span>
          </div>
        </div>
      </article>
    </div>
  );
}
