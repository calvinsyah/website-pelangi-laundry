import { FileCheck2, Thermometer, ClipboardCheck, HardHat } from "lucide-react";
import { copy, type Lang } from "../data/content";

const icons = [FileCheck2, Thermometer, ClipboardCheck, HardHat];

export function TrustBand({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {t.trustBadges.map((b, i) => {
        const Icon = icons[i] ?? FileCheck2;
        return (
          <div
            key={b.title}
            className="reveal group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="bg-brand-100/50 group-hover:bg-brand-200/60 pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full blur-2xl transition" />
            <div className="relative">
              <div className="from-brand-500 to-brand-700 shadow-brand-900/20 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-4 text-base font-bold text-slate-900">{b.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{b.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
