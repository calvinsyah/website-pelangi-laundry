import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { copy, type Lang } from "../data/content";
import {
  getProblems,
  problemSegments,
  type Segment,
} from "../data/problemSolutions";
import { WhatsAppButton } from "./ui";
import { cn } from "../utils/cn";

const icons = {
  hotel: Building2,
  restaurant: UtensilsCrossed,
  spa: Sparkles,
} as const;

export function ProblemSolutions({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [active, setActive] = useState<Segment>("hotel");
  const problems = getProblems(active);

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-2xl shadow-slate-900/15">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-accent-500/10 blur-3xl" />

      <div className="relative p-5 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-300/20 bg-red-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-red-200">
              <AlertTriangle className="h-3.5 w-3.5" />
              {t.problemLabel}
            </div>
            <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {t.problemsTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.problemsSubtitle}
            </p>
          </div>

          <div className="flex shrink-0 rounded-full border border-white/10 bg-white/5 p-1">
            {problemSegments.map((segment) => {
              const Icon = icons[segment.id];
              const isActive = active === segment.id;
              return (
                <button
                  key={segment.id}
                  type="button"
                  onClick={() => setActive(segment.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold transition sm:px-4",
                    isActive
                      ? "bg-white text-slate-900 shadow-lg"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {segment.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {problems.map((item) => (
            <article
              key={item.id}
              className="group grid gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition hover:border-brand-300/40 hover:bg-white/[0.1] lg:grid-cols-[0.95fr_1.05fr_0.75fr] lg:items-center lg:gap-8"
            >
              <div className="flex gap-4">
                <span className="font-display text-lg font-extrabold text-red-300/80">
                  {item.index}
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-red-200/70">
                    {t.problemWord}
                  </p>
                  <h4 className="mt-1 font-display text-base font-bold leading-snug text-white sm:text-lg">
                    {item.problem[lang]}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.impact[lang]}
                  </p>
                </div>
              </div>

              <div className="relative border-l border-brand-300/30 pl-5 lg:pl-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-300">
                  {t.solutionWord}
                </p>
                <h4 className="mt-1 flex items-center gap-2 font-display text-base font-bold text-white sm:text-lg">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-300" />
                  {item.solutionTitle[lang]}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.solution[lang]}
                </p>
              </div>

              <div className="rounded-xl border border-accent-300/15 bg-accent-300/10 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-300">
                  {t.outcomeWord}
                </p>
                <p className="mt-1.5 font-display text-sm font-bold leading-snug text-accent-50">
                  {item.outcome[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="max-w-lg text-sm text-slate-400">
            {t.problemClosing}
          </p>
          <WhatsAppButton
            message={t.waMessages.general}
            variant="primary"
            icon="chat"
            className="shrink-0"
          >
            {t.ctaProblem}
            <ArrowRight className="h-4 w-4" />
          </WhatsAppButton>
        </div>
      </div>
    </div>
  );
}