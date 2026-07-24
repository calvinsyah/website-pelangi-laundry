import { useReveal } from "../hooks/useReveal";
import { useState } from "react";
import { Building2, UtensilsCrossed, Sparkles, X } from "lucide-react";
import { clients, gallery, copy, type Lang } from "../data/content";
import {
  Section,
  SectionHeader,
  PageHero,
  ClientLogo,
  CtaBanner,
} from "../components/ui";
import { cn } from "../utils/cn";

type Filter = "all" | "hotel" | "restaurant" | "spa";

export default function Clients({ lang }: { lang: Lang }) {
  const t = copy[lang];
  useReveal();
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filters: { id: Filter; label: string; icon?: typeof Building2 }[] = [
    { id: "all", label: lang === "id" ? "Semua" : "All" },
    { id: "hotel", label: lang === "id" ? "Hotel" : "Hotel", icon: Building2 },
    {
      id: "restaurant",
      label: lang === "id" ? "Restoran" : "Restaurant",
      icon: UtensilsCrossed,
    },
    { id: "spa", label: "Spa", icon: Sparkles },
  ];

  const filtered =
    filter === "all" ? clients : clients.filter((c) => c.segment === filter);

  const active = gallery.find((g) => g.id === lightbox);

  return (
    <>
      <PageHero
        eyebrow={t.nav.clients}
        title={t.clientsTitle}
        subtitle={t.clientsSubtitle}
        image="https://images.pexels.com/photos/34636330/pexels-photo-34636330.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      />

      <Section>
        <SectionHeader
          eyebrow={lang === "id" ? "Portofolio" : "Portfolio"}
          title={lang === "id" ? "Daftar Klien" : "Client List"}
          subtitle={
            lang === "id"
              ? "Nama di bawah bersifat placeholder mockup — akan diganti daftar & logo resmi."
              : "Names below are mockup placeholders — to be replaced with official list & logos."
          }
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const Icon = f.icon;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition",
                  filter === f.id
                    ? "bg-brand-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                )}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
          {filtered.map((c) => (
            <div key={c.id} className="flex justify-center">
              <ClientLogo name={c.name} />
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeader
          eyebrow={lang === "id" ? "Galeri" : "Gallery"}
          title={t.galleryTitle}
          subtitle={t.gallerySubtitle}
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {gallery.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setLightbox(g.id)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <img
                src={g.src}
                alt={g.alt[lang]}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-slate-900/0 transition group-hover:bg-slate-900/25" />
            </button>
          ))}
        </div>
      </Section>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt[lang]}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={active.src}
            alt={active.alt[lang]}
            className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <CtaBanner
        title={t.ctaBannerTitle}
        subtitle={t.ctaBannerSubtitle}
        inquiryLabel={t.ctaInquiry}
        proposalLabel={t.ctaProposal}
        inquiryMsg={t.waMessages.general}
        proposalMsg={t.waMessages.proposal}
      />
    </>
  );
}
