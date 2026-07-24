import { useReveal } from "../hooks/useReveal";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { company, copy, type Lang } from "../data/content";
import {
  Section,
  PageHero,
  WhatsAppButton,
} from "../components/ui";
import { AnimatedCounter } from "../components/AnimatedCounter";

export default function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang];
  useReveal();

  const cards = [
    {
      icon: MapPin,
      label: t.addressLabel,
      value: company.address,
      href: company.mapsLink,
      external: true,
    },
    {
      icon: Phone,
      label: t.phoneLabel,
      value: company.phone,
      href: `https://wa.me/${company.phone.replace(/\D/g, "").replace(/^0/, "62")}`,
      external: true,
    },
    {
      icon: Mail,
      label: t.emailLabel,
      value: company.email,
      href: `mailto:${company.email}`,
    },
    {
      icon: Clock,
      label: t.hoursLabel,
      value: company.hours[lang],
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.nav.contact}
        title={t.contactTitle}
        subtitle={t.contactSubtitle}
      />

      <Section className="pt-12 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {cards.map((c) => {
                const Icon = c.icon;
                const inner = (
                  <>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {c.label}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                        <span className="truncate">{c.value}</span>
                        {c.external && (
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        )}
                      </div>
                    </div>
                  </>
                );

                if (c.href) {
                  return (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-200 hover:shadow-md"
                    >
                      {inner}
                    </a>
                  );
                }

                return (
                  <div
                    key={c.label}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-brand-700 to-slate-900 p-6 text-white shadow-lg">
              <h2 className="font-display text-xl font-bold">
                {lang === "id" ? "Hubungi langsung" : "Reach us directly"}
              </h2>
              <p className="mt-2 text-sm text-brand-100">
                {lang === "id"
                  ? "Dua opsi cepat via WhatsApp — tanpa formulir, tanpa menunggu balasan email."
                  : "Two quick WhatsApp options — no forms, no waiting on email replies."}
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <WhatsAppButton message={t.waMessages.general} variant="primary" className="w-full">
                  {t.ctaInquiry}
                </WhatsAppButton>
                <WhatsAppButton
                  message={t.waMessages.proposal}
                  variant="outline"
                  icon="file"
                  className="w-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:border-white/40"
                >
                  {t.ctaProposal}
                </WhatsAppButton>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-4 font-display text-lg font-bold text-slate-900">
              {t.mapTitle}
            </h2>
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <iframe
                title={t.mapTitle}
                src={company.mapsEmbed}
                className="h-[360px] w-full border-0 sm:h-[480px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={company.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              {lang === "id" ? "Buka di Google Maps" : "Open in Google Maps"}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </Section>

      {/* Company identity strip */}
      <Section className="border-t border-slate-100 bg-slate-50">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {lang === "id" ? "Nama legal" : "Legal name"}
              </div>
              <div className="mt-1 font-semibold text-slate-900">{company.legalName}</div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Brand
              </div>
              <div className="mt-1 font-semibold text-slate-900">{company.name}</div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {lang === "id" ? "Fokus" : "Focus"}
              </div>
              <div className="mt-1 font-semibold text-slate-900">
                {lang === "id"
                  ? "Laundry B2B — Hotel, Restoran, Spa"
                  : "B2B Laundry — Hotel, Restaurant, Spa"}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Quick stats */}
      <Section className="bg-white">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: company.established, label: t.stats.established, suffix: "" },
            { value: company.activeClients, label: t.stats.clients, suffix: "+" },
            { value: company.experienceYears, label: t.stats.experience, suffix: "+" },
            { value: 6, label: lang === "id" ? "Tahap Proses" : "Process Stages", suffix: "" },
          ].map((s) => (
            <div
              key={s.label}
              className="reveal rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 text-center shadow-sm"
            >
              <div className="font-display text-3xl font-extrabold text-brand-700 sm:text-4xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-sm font-medium text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
