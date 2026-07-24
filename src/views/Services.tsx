import { useReveal } from "../hooks/useReveal";
import { Building2, UtensilsCrossed, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { services, copy, type Lang } from "../data/content";
import { Section, SectionHeader, PageHero, WhatsAppButton, CtaBanner } from "../components/ui";

const icons = {
  hotel: Building2,
  restaurant: UtensilsCrossed,
  spa: Sparkles,
} as const;

const waKey = {
  hotel: "hotel",
  restaurant: "restaurant",
  spa: "spa",
} as const;

export default function Services({ lang }: { lang: Lang }) {
  const t = copy[lang];
  useReveal();

  return (
    <>
      <PageHero
        eyebrow={t.nav.services}
        title={t.servicesTitle}
        subtitle={t.servicesSubtitle}
        image="https://images.pexels.com/photos/8774395/pexels-photo-8774395.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
      />

      <Section className="pt-12 sm:pt-16">
        <div className="space-y-16">
          {services.map((svc, idx) => {
            const Icon = icons[svc.id as keyof typeof icons];
            const name = t.serviceNames[svc.id as keyof typeof t.serviceNames];
            const short = t.serviceShort[svc.id as keyof typeof t.serviceShort];
            const benefits = t.serviceBenefits[svc.id as keyof typeof t.serviceBenefits];
            const msg = t.waMessages[waKey[svc.id as keyof typeof waKey]];
            const reverse = idx % 2 === 1;

            return (
              <article
                key={svc.id}
                id={svc.id}
                className="reveal scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl hover:shadow-slate-900/5"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div
                  className={`grid lg:grid-cols-2 ${reverse ? "lg:[&>div:first-child]:order-2" : ""}`}
                >
                  <div className="relative min-h-[260px] lg:min-h-full">
                    <img
                      src={svc.image}
                      alt={name}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-900/10" />
                  </div>

                  <div className="p-6 sm:p-8 lg:p-10">
                    <div className="bg-brand-50 text-brand-700 mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                      {name}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">{short}</p>

                    <div className="mt-8 grid gap-8 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                          {t.itemsHandled}
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {svc.items[lang].map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <CheckCircle2 className="text-brand-600 mt-0.5 h-4 w-4 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                          {t.benefitsTitle}
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                              <CheckCircle2 className="text-accent-500 mt-0.5 h-4 w-4 shrink-0" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8">
                      <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                        {t.workflowTitle}
                      </h3>
                      <ol className="mt-4 flex flex-wrap items-center gap-2">
                        {svc.workflow[lang].map((step, i) => (
                          <li key={step} className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
                              <span className="bg-brand-600 flex h-5 w-5 items-center justify-center rounded-full text-[10px] text-white">
                                {i + 1}
                              </span>
                              {step}
                            </span>
                            {i < svc.workflow[lang].length - 1 && (
                              <ArrowRight className="hidden h-3.5 w-3.5 text-slate-300 sm:block" />
                            )}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-8">
                      <WhatsAppButton message={msg}>{t.ctaInquiry}</WhatsAppButton>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section className="bg-slate-50 pt-4">
        <SectionHeader
          title={
            lang === "id"
              ? "Satu mitra untuk tiga segmen hospitality"
              : "One partner for three hospitality segments"
          }
          subtitle={
            lang === "id"
              ? "Baik Anda mengelola hotel, restoran, maupun spa — alur pickup, proses, dan delivery kami disesuaikan dengan ritme operasional properti Anda."
              : "Whether you run a hotel, restaurant, or spa — our pickup, process, and delivery flow adapts to your property's operational rhythm."
          }
          align="center"
        />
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
