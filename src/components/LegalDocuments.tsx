import {
  Building2,
  Check,
  FileCheck2,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { copy, type Lang } from "../data/content";
import { legalDocuments } from "../data/legalDocuments";
import { WhatsAppButton } from "./ui";

export function LegalDocuments({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <div className="reveal relative overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-2xl shadow-slate-900/15">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-30" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-accent-400/10 blur-3xl" />

      <div className="relative grid gap-10 p-6 sm:p-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:p-12">
        <div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-900/30">
            <ShieldCheck className="h-7 w-7" />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-brand-300">
            {t.legalEyebrow}
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t.legalTitle}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {t.legalSubtitle}
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
            <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
            <p className="text-sm leading-relaxed text-slate-300">
              {t.legalPrivacyNote}
            </p>
          </div>

          <WhatsAppButton
            message={t.waMessages.legal}
            variant="primary"
            className="mt-6"
          >
            {t.legalCta}
          </WhatsAppButton>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-brand-300" />
              <span className="text-sm font-semibold text-slate-200">
                CV. Pelangi Sepuluh Bersaudara
              </span>
            </div>
            <span className="rounded-full border border-brand-300/20 bg-brand-300/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-200">
              {legalDocuments.length} {t.legalDocumentCount}
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
            {legalDocuments.map((document, index) => (
              <div
                key={document.id}
                className="group flex items-center gap-4 border-b border-white/10 px-4 py-4 transition last:border-b-0 hover:bg-white/[0.06] sm:px-5"
              >
                <span className="font-display text-xs font-bold text-slate-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-300">
                  <FileCheck2 className="h-4 w-4" />
                </div>
                <span className="min-w-0 flex-1 text-sm font-semibold text-slate-100">
                  {document.name}
                </span>
                <span className="hidden items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300 sm:inline-flex">
                  <Check className="h-3.5 w-3.5" />
                  {t.legalAvailable}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <MessageCircle className="h-3.5 w-3.5" />
            {t.legalProcessNote}
          </div>
        </div>
      </div>
    </div>
  );
}