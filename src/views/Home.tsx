import { useReveal } from "../hooks/useReveal";

import {
  Building2,
  UtensilsCrossed,
  Sparkles,
  CalendarDays,
  Users,
  Award,
  Briefcase,
  ArrowRight,
  Sparkle,
} from "lucide-react";
import {
  company,
  clients,
  gallery,
  copy,
  pathFor,
  type Lang,
} from "../data/content";
import {
  Section,
  SectionHeader,
  WhatsAppButton,
  TextLink,
  StatCard,
  CtaBanner,
  ClientMarquee,
} from "../components/ui";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { WhyPelangi } from "../components/WhyPelangi";
import { CompareTable } from "../components/CompareTable";
import { TrustBand } from "../components/TrustBand";
import { ProcessFlow } from "../components/ProcessFlow";
import { FAQ } from "../components/FAQ";
import { ProblemSolutions } from "../components/ProblemSolutions";
import { SignatureCapabilities } from "../components/SignatureCapabilities";

const serviceMeta = [
  {
    id: "hotel" as const,
    icon: Building2,
    image:
      "https://images.pexels.com/photos/18071807/pexels-photo-18071807.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
  },
  {
    id: "restaurant" as const,
    icon: UtensilsCrossed,
    image:
      "https://images.pexels.com/photos/4253303/pexels-photo-4253303.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
  },
  {
    id: "spa" as const,
    icon: Sparkles,
    image:
      "https://images.pexels.com/photos/6634854/pexels-photo-6634854.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
  },
];

export default function Home({ lang }: { lang: Lang }) {
  const t = copy[lang];
  useReveal();
  const previewGallery = gallery.slice(0, 6);

  return (
    <>
      {/* HERO — bold cinematic */}
      <section className="relative min-h-[88vh] overflow-hidden bg-slate-950 text-white">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/8774443/pexels-photo-8774443.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=2000"
            alt=""
            className="h-full w-full object-cover opacity-40"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/85 to-brand-950/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-500/25 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-500/15 via-transparent to-transparent" />
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid-dark opacity-40" />

        {/* Floating bubbles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="float-slow absolute left-[8%] top-[22%] h-3 w-3 rounded-full bg-brand-300/60 blur-[1px]" />
          <div className="float-slower absolute left-[18%] top-[60%] h-2 w-2 rounded-full bg-accent-400/70" />
          <div className="float-slow absolute right-[12%] top-[28%] h-4 w-4 rounded-full bg-brand-400/40 blur-[1px]" />
          <div className="float-slower absolute right-[24%] top-[68%] h-2.5 w-2.5 rounded-full bg-white/40" />
          <div className="float-slow absolute left-[44%] top-[14%] h-1.5 w-1.5 rounded-full bg-accent-300/80" />
        </div>

        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6">
          <div className="max-w-3xl animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-brand-100 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
              </span>
              {t.tagline}
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              <span className="block">{t.heroTitle.split(" ").slice(0, 3).join(" ")}</span>
              <span className="block shimmer-text">
                {t.heroTitle.split(" ").slice(3).join(" ")}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                message={t.waMessages.general}
                variant="primary"
                glow
                className="px-7 py-4 text-base"
              >
                {t.ctaWhatsapp}
              </WhatsAppButton>
              <a
                href={pathFor(lang, "services")}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                {t.ctaLearnMore}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Floating stats card */}
          <div className="mt-16 grid max-w-4xl grid-cols-2 gap-3 animate-fade-up delay-200 sm:grid-cols-4 sm:gap-4">
            {[
              {
                value: company.established,
                label: t.stats.established,
                suffix: "",
                icon: CalendarDays,
              },
              {
                value: company.activeClients,
                label: t.stats.clients,
                suffix: "+",
                icon: Users,
              },
              {
                value: company.experienceYears,
                label: t.stats.experience,
                suffix: "+",
                icon: Award,
              },
              { value: 100, label: t.stats.focus, suffix: "%", icon: Briefcase },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition hover:border-white/25 hover:bg-white/10 sm:p-5"
                >
                  <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-brand-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-300 sm:text-sm">
                    {s.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-slate-950" />
      </section>

      {/* STATS strip */}
      <Section className="border-b border-slate-100 bg-white py-12 sm:py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            value={String(company.established)}
            label={t.stats.established}
            icon={CalendarDays}
          />
          <StatCard
            value={`${company.activeClients}+`}
            label={t.stats.clients}
            icon={Users}
          />
          <StatCard
            value={`${company.experienceYears}+`}
            label={t.stats.experience}
            icon={Award}
          />
          <StatCard value="B2B" label={t.stats.focus} icon={Briefcase} />
        </div>
      </Section>

      {/* SERVICES */}
      <Section className="relative overflow-hidden bg-slate-50">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <div className="relative">
          <SectionHeader
            eyebrow={lang === "id" ? "Layanan" : "Services"}
            title={t.servicesTitle}
            subtitle={t.servicesSubtitle}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {serviceMeta.map((s, i) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.id}
                  className="reveal group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-900/10"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={s.image}
                      alt={t.serviceNames[s.id]}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 text-brand-700 shadow-lg backdrop-blur">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-700 backdrop-blur">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {t.serviceNames[s.id]}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {t.serviceShort[s.id]}
                    </p>
                    <TextLink to={pathFor(lang, "services")} className="mt-4">
                      {t.ctaLearnMore}
                    </TextLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      {/* PROBLEM-SOLUTION — turns operational pain into the marketing promise */}
      <Section className="bg-slate-50 pt-0">
        <ProblemSolutions lang={lang} />
      </Section>

      {/* SIGNATURE CAPABILITIES — spotting + Diversey */}
      <Section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-brand-100/40 blur-3xl" />
        <div className="relative">
          <SectionHeader
            eyebrow={t.signatureLabel}
            title={t.signatureTitle}
            subtitle={t.signatureSubtitle}
            align="center"
          />
          <SignatureCapabilities lang={lang} />
        </div>
      </Section>

      {/* WHY PELANGI — interactive tabs */}
      <Section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-brand-100/40 blur-3xl" />
        <div className="relative">
          <SectionHeader
            eyebrow={lang === "id" ? "Keunggulan" : "Advantages"}
            title={t.whyTitle}
            subtitle={t.whySubtitle}
          />
          <WhyPelangi lang={lang} />
        </div>
      </Section>

      {/* PROCESS visualization */}
      <Section className="bg-gradient-to-b from-slate-50 to-white">
        <SectionHeader
          eyebrow={lang === "id" ? "Proses" : "Process"}
          title={t.processTitle}
          subtitle={t.processSubtitle}
          align="center"
        />
        <ProcessFlow lang={lang} />
      </Section>

      {/* COMPARISON */}
      <Section className="bg-white">
        <SectionHeader
          eyebrow={lang === "id" ? "Perbandingan" : "Comparison"}
          title={t.compareTitle}
          subtitle={t.compareSubtitle}
          align="center"
        />
        <div className="reveal">
          <CompareTable lang={lang} />
        </div>
      </Section>

      {/* TRUST / SOP band */}
      <Section className="bg-slate-50">
        <SectionHeader
          eyebrow={lang === "id" ? "Standar" : "Standards"}
          title={t.trustTitle}
          subtitle={t.trustSubtitle}
        />
        <TrustBand lang={lang} />
      </Section>

      {/* CLIENTS marquee */}
      <Section className="bg-slate-50 pt-0">
        <SectionHeader
          eyebrow={lang === "id" ? "Klien" : "Clients"}
          title={t.clientsTitle}
          subtitle={t.clientsSubtitle}
          align="center"
        />
        <ClientMarquee names={clients.map((c) => c.name)} />
        <div className="mt-8 text-center">
          <TextLink to={pathFor(lang, "clients")}>{t.ctaViewAll}</TextLink>
        </div>
      </Section>

      {/* GALLERY preview */}
      <Section>
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow={lang === "id" ? "Galeri" : "Gallery"}
            title={t.galleryTitle}
            subtitle={t.gallerySubtitle}
          />
          <TextLink to={pathFor(lang, "clients")} className="shrink-0 sm:mb-10">
            {t.ctaViewAll}
          </TextLink>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {previewGallery.map((g, i) => (
            <div
              key={g.id}
              className={`reveal-scale group relative overflow-hidden rounded-2xl ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={g.src}
                alt={g.alt[lang]}
                className={`w-full object-cover transition duration-700 group-hover:scale-110 ${i === 0 ? "aspect-[16/10] md:h-full md:aspect-auto" : "aspect-[4/3]"}`}
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 transition group-hover:opacity-100" />
              {i === 0 && (
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-white">
                  <Sparkle className="h-4 w-4 text-accent-400" />
                  <span className="text-sm font-semibold">{g.alt[lang]}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      <CtaBanner
        title={t.ctaBannerTitle}
        subtitle={t.ctaBannerSubtitle}
        inquiryLabel={t.ctaInquiry}
        proposalLabel={t.ctaProposal}
        inquiryMsg={t.waMessages.general}
        proposalMsg={t.waMessages.proposal}
      />

      {/* FAQ */}
      <Section className="bg-slate-50">
        <SectionHeader
          eyebrow="FAQ"
          title={t.faqTitle}
          subtitle={t.faqSubtitle}
          align="center"
        />
        <FAQ lang={lang} />
      </Section>
    </>
  );
}
