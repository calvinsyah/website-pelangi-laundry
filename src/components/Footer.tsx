import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { company, copy, pathFor, waLink, type Lang } from "../data/content";

export function Footer({ lang }: { lang: Lang }) {
  const t = copy[lang];

  const links = [
    { to: pathFor(lang, "home"), label: t.nav.home },
    { to: pathFor(lang, "about"), label: t.nav.about },
    { to: pathFor(lang, "services"), label: t.nav.services },
    { to: pathFor(lang, "clients"), label: t.nav.clients },
    { to: pathFor(lang, "contact"), label: t.nav.contact },
  ];

  return (
    <>
      <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="from-brand-400 to-brand-700 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br">
                <svg viewBox="0 0 32 32" className="h-6 w-6 text-white" fill="none" aria-hidden>
                  <path
                    d="M8 18c0-4 3-8 8-8s8 4 8 8"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 20h20"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="12" r="1.5" fill="#fbbf24" />
                  <circle cx="16" cy="9.5" r="1.5" fill="#38bdf8" />
                  <circle cx="20" cy="12" r="1.5" fill="#a78bfa" />
                </svg>
              </div>
              <div>
                <div className="font-display text-base font-bold text-white">Pelangi Laundry</div>
                <div className="text-[11px] text-slate-400">{company.legalName}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">{t.footerTagline}</p>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              {lang === "id" ? "Navigasi" : "Navigate"}
            </h3>
            <ul className="space-y-2 text-sm">
              {links.map((l) => (
                <li key={l.to}>
                  <a href={l.to} className="transition hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              {lang === "id" ? "Layanan" : "Services"}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={pathFor(lang, "services")} className="transition hover:text-white">
                  {t.serviceNames.hotel}
                </a>
              </li>
              <li>
                <a href={pathFor(lang, "services")} className="transition hover:text-white">
                  {t.serviceNames.restaurant}
                </a>
              </li>
              <li>
                <a href={pathFor(lang, "services")} className="transition hover:text-white">
                  {t.serviceNames.spa}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              {t.nav.contact}
            </h3>
            <a
              href={company.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 transition hover:text-white"
            >
              <MapPin className="text-brand-400 mt-0.5 h-4 w-4 shrink-0" />
              <span>{company.address}</span>
            </a>
            <a
              href={`tel:${company.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Phone className="text-brand-400 h-4 w-4 shrink-0" />
              {company.phone}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Mail className="text-brand-400 h-4 w-4 shrink-0" />
              {company.email}
            </a>
            <div className="flex items-start gap-2">
              <Clock className="text-brand-400 mt-0.5 h-4 w-4 shrink-0" />
              <span>{company.hours[lang]}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
            <p>
              © {new Date().getFullYear()} {company.legalName}. {t.footerRights}
            </p>
            <p>Surabaya, Indonesia</p>
          </div>
        </div>
      </footer>

      {/* Floating WA */}
      <a
        href={waLink(t.waMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-700/30 transition hover:scale-105 hover:bg-[#1ebe57] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        aria-label={t.ctaWhatsapp}
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </>
  );
}
