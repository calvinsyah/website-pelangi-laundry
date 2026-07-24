import { Check, X } from "lucide-react";
import { copy, type Lang } from "../data/content";
import { cn } from "../utils/cn";

export function CompareTable({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="grid grid-cols-3 bg-slate-50">
        <div className="p-4 sm:p-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {lang === "id" ? "Aspek" : "Aspect"}
          </span>
        </div>
        <div className="border-l border-slate-200 bg-gradient-to-br from-brand-50 to-white p-4 text-center sm:p-5">
          <div className="font-display text-base font-extrabold text-brand-700">
            Pelangi Laundry
          </div>
          <div className="mt-0.5 text-[11px] font-medium text-brand-600">
            {lang === "id" ? "Rekomendasi" : "Recommended"}
          </div>
        </div>
        <div className="border-l border-slate-200 p-4 text-center sm:p-5">
          <div className="font-display text-base font-bold text-slate-500">
            {lang === "id" ? "Laundry Konvensional" : "Conventional Laundry"}
          </div>
        </div>
      </div>

      {t.compareRows.map((row, i) => (
        <div
          key={row.label}
          className={cn(
            "grid grid-cols-3 border-t border-slate-100 transition hover:bg-slate-50/60",
            i % 2 === 1 && "bg-slate-50/30"
          )}
        >
          <div className="p-4 text-sm font-semibold text-slate-700 sm:p-5">
            {row.label}
          </div>
          <div className="flex items-center justify-center gap-2 border-l border-slate-100 bg-brand-50/30 p-4 text-center sm:p-5">
            <Check className="h-4 w-4 shrink-0 text-brand-600" />
            <span className="text-sm font-medium text-slate-800">
              {row.pelangi}
            </span>
          </div>
          <div className="flex items-center justify-center gap-2 border-l border-slate-100 p-4 text-center sm:p-5">
            <X className="h-4 w-4 shrink-0 text-slate-300" />
            <span className="text-sm text-slate-500">{row.others}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
