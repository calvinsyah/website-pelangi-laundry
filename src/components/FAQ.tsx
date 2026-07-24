import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { copy, type Lang } from "../data/content";
import { cn } from "../utils/cn";

export function FAQ({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {t.faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className={cn(
              "overflow-hidden rounded-2xl border transition",
              isOpen
                ? "border-brand-200 bg-white shadow-md shadow-brand-900/5"
                : "border-slate-200 bg-white hover:border-slate-300"
            )}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition",
                    isOpen
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-base font-bold text-slate-900">
                  {f.q}
                </span>
              </span>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition",
                  isOpen
                    ? "bg-brand-600 text-white rotate-180"
                    : "bg-slate-100 text-slate-600"
                )}
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>
            <div
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 pl-[68px] text-sm leading-relaxed text-slate-600">
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
