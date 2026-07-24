import { useState } from "react";
import { CheckCircle2, ShieldCheck, Truck, Gauge, Handshake } from "lucide-react";
import type { Lang } from "../data/content";
import { copy } from "../data/content";
import { cn } from "../utils/cn";

const iconMap = {
  hygiene: ShieldCheck,
  reliability: Truck,
  capacity: Gauge,
  partnership: Handshake,
} as const;

export function WhyPelangi({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [active, setActive] = useState<string>(t.whyTabs[0].id);
  const tab = t.whyTabs.find((x) => x.id === active) ?? t.whyTabs[0];
  const Icon = iconMap[tab.id as keyof typeof iconMap] ?? ShieldCheck;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Tabs */}
      <div className="lg:col-span-5">
        <div className="flex flex-col gap-2">
          {t.whyTabs.map((tb, i) => {
            const TabIcon = iconMap[tb.id as keyof typeof iconMap] ?? ShieldCheck;
            const isActive = tb.id === active;
            return (
              <button
                key={tb.id}
                type="button"
                onClick={() => setActive(tb.id)}
                className={cn(
                  "group relative flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300",
                  isActive
                    ? "border-brand-300 bg-white shadow-lg shadow-brand-900/5"
                    : "border-slate-200 bg-white/60 hover:border-slate-300 hover:bg-white"
                )}
              >
                <div
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition",
                    isActive
                      ? "bg-gradient-to-br from-brand-500 to-brand-700 text-white"
                      : "bg-slate-100 text-slate-500 group-hover:text-brand-600"
                  )}
                >
                  <TabIcon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-400">
                      0{i + 1}
                    </span>
                    <span
                      className={cn(
                        "font-display text-base font-bold transition",
                        isActive ? "text-slate-900" : "text-slate-700"
                      )}
                    >
                      {tb.label}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                    {tb.title}
                  </p>
                </div>
                <div
                  className={cn(
                    "h-8 w-1 rounded-full transition-all",
                    isActive ? "bg-brand-500" : "bg-transparent"
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel */}
      <div className="lg:col-span-7">
        <div
          key={tab.id}
          className="animate-fade-up relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-white to-brand-50/40 p-6 shadow-sm sm:p-8"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-200/30 blur-3xl" />
          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-900/20">
              <Icon className="h-7 w-7" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {tab.title}
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
              {tab.desc}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {tab.points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white/70 p-3"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span className="text-sm font-medium text-slate-700">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
