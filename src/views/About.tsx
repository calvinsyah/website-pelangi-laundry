import { useReveal } from "../hooks/useReveal";
import { ShieldCheck, Clock3, Handshake, Gauge, Droplets, Beaker } from "lucide-react";
import { company, copy, type Lang } from "../data/content";
import { Section, SectionHeader, PageHero, CtaBanner } from "../components/ui";
import { TrustBand } from "../components/TrustBand";
import { ProcessFlow } from "../components/ProcessFlow";
import { VisionMission } from "../components/VisionMission";
import { SignatureCapabilities } from "../components/SignatureCapabilities";
import { LegalDocuments } from "../components/LegalDocuments";

const valueIcons = [Droplets, Beaker, ShieldCheck, Clock3, Handshake, Gauge];

export default function About({ lang }: { lang: Lang }) {
  const t = copy[lang];
  useReveal();

  return (
    <>
      <PageHero
        eyebrow={t.nav.about}
        title={t.aboutTitle}
        subtitle={t.aboutLead}
        image="https://images.pexels.com/photos/8774400/pexels-photo-8774400.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
              {company.legalName}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {lang === "id"
                ? "Sejarah & Fokus Bisnis"
                : "History & Business Focus"}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              {t.aboutBody.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-2">
            <div className="sticky top-24 space-y-4 rounded-3xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-slate-900">
                {lang === "id" ? "Sekilas" : "At a Glance"}
              </h3>
              <dl className="space-y-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                  <dt className="text-slate-500">{lang === "id" ? "Badan hukum" : "Legal entity"}</dt>
                  <dd className="text-right font-semibold text-slate-800">CV</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                  <dt className="text-slate-500">{t.stats.established}</dt>
                  <dd className="font-semibold text-slate-800">{company.established}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                  <dt className="text-slate-500">{lang === "id" ? "Lokasi" : "Location"}</dt>
                  <dd className="text-right font-semibold text-slate-800">{company.city}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                  <dt className="text-slate-500">{lang === "id" ? "Segmen" : "Segment"}</dt>
                  <dd className="font-semibold text-slate-800">B2B only</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">{lang === "id" ? "Industri" : "Industry"}</dt>
                  <dd className="text-right font-semibold text-slate-800">
                    {lang === "id" ? "Hospitality laundry" : "Hospitality laundry"}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </Section>

      {/* VISI & MISI */}
      <Section className="bg-slate-50">
        <SectionHeader
          eyebrow={lang === "id" ? "Arah & Komitmen" : "Direction & Commitment"}
          title={lang === "id" ? "Visi & Misi" : "Vision & Mission"}
          subtitle={
            lang === "id"
              ? "Fondasi yang memandu setiap keputusan operasional kami dalam melayani mitra hospitality."
              : "The foundation guiding every operational decision we make for our hospitality partners."
          }
          align="center"
        />
        <VisionMission lang={lang} />
      </Section>

      {/* LEGALITAS — documents are shared privately upon client request */}
      <Section>
        <LegalDocuments lang={lang} />
      </Section>

      {/* SIGNATURE CAPABILITIES */}
      <Section className="bg-slate-50">
        <SectionHeader
          eyebrow={t.signatureLabel}
          title={t.signatureTitle}
          subtitle={t.signatureSubtitle}
          align="center"
        />
        <SignatureCapabilities lang={lang} />
      </Section>

      <Section>
        <SectionHeader
          eyebrow={lang === "id" ? "Keunggulan" : "Strengths"}
          title={t.valuesTitle}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.values.map((v, i) => {
            const Icon = valueIcons[i] ?? ShieldCheck;
            const isSignature = i < 2;
            return (
              <div
                key={v.title}
                className={
                  "reveal group relative flex gap-4 rounded-2xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 " +
                  (isSignature
                    ? "border-brand-200 bg-gradient-to-br from-white to-brand-50/50"
                    : "border-slate-200/80 bg-white")
                }
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {isSignature && (
                  <span className="absolute right-3 top-3 rounded-full bg-accent-400 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-slate-900">
                    Signature
                  </span>
                )}
                <div
                  className={
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md " +
                    (isSignature
                      ? "bg-gradient-to-br from-brand-600 to-slate-900 shadow-brand-900/25"
                      : "bg-gradient-to-br from-brand-500 to-brand-700 shadow-brand-900/20")
                  }
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {v.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {v.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Trust / SOP */}
      <Section>
        <SectionHeader
          eyebrow={lang === "id" ? "Standar" : "Standards"}
          title={t.trustTitle}
          subtitle={t.trustSubtitle}
        />
        <TrustBand lang={lang} />
      </Section>

      {/* Process */}
      <Section className="bg-slate-50">
        <SectionHeader
          eyebrow={lang === "id" ? "Proses" : "Process"}
          title={t.processTitle}
          subtitle={t.processSubtitle}
          align="center"
        />
        <ProcessFlow lang={lang} />
      </Section>

      {/* Timeline visual */}
      <Section>
        <SectionHeader
          eyebrow={lang === "id" ? "Perjalanan" : "Journey"}
          title={lang === "id" ? "Jejak Operasional" : "Operational Timeline"}
        />
        <ol className="relative space-y-0 border-l-2 border-brand-100 ml-3 sm:ml-4">
          {[
            {
              year: "2017",
              title: lang === "id" ? "Berdiri di Surabaya" : "Founded in Surabaya",
              desc:
                lang === "id"
                  ? "CV. Pelangi Sepuluh Bersaudara memulai layanan laundry komersial."
                  : "CV. Pelangi Sepuluh Bersaudara begins commercial laundry services.",
            },
            {
              year: "2019+",
              title: lang === "id" ? "Fokus hospitality B2B" : "B2B hospitality focus",
              desc:
                lang === "id"
                  ? "Memperkuat layanan khusus hotel, restoran, dan spa."
                  : "Strengthening dedicated services for hotels, restaurants, and spas.",
            },
            {
              year: "2024+",
              title: lang === "id" ? "Kapasitas & kemitraan" : "Capacity & partnerships",
              desc:
                lang === "id"
                  ? "Memperluas kapasitas operasional dan jaringan klien institusi."
                  : "Expanding operational capacity and institutional client network.",
            },
          ].map((item) => (
            <li key={item.year} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-brand-500 bg-white" />
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                {item.year}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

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
