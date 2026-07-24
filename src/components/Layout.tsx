import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { company, copy, pathFor, switchLangPath, waLink, type Lang } from "../data/content";
import { cn } from "../utils/cn";
import { useSeo } from "../hooks/useSeo";
import { useReveal } from "../hooks/useReveal";
import { siteConfig } from "../config/site";

function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="from-brand-500 via-brand-600 to-brand-800 shadow-brand-600/25 relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br shadow-md">
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-white" fill="none" aria-hidden>
          <path
            d="M8 18c0-4 3-8 8-8s8 4 8 8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M6 20h20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.5" fill="#fbbf24" />
          <circle cx="16" cy="9.5" r="1.5" fill="#38bdf8" />
          <circle cx="20" cy="12" r="1.5" fill="#a78bfa" />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="font-display text-[15px] font-bold tracking-tight text-slate-900">
          Pelangi Laundry
        </div>
        <div className="text-brand-600 text-[10px] font-medium tracking-[0.14em] uppercase">
          B2B Hospitality
        </div>
      </div>
    </div>
  );
}

export function Layout({
  lang,
  currentPath,
  children,
}: {
  lang: Lang;
  currentPath: string;
  children: ReactNode;
}) {
  const t = copy[lang];
  useSeo(lang);
  useReveal();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: pathFor(lang, "home"), label: t.nav.home, end: true },
    { to: pathFor(lang, "about"), label: t.nav.about },
    { to: pathFor(lang, "services"), label: t.nav.services },
    { to: pathFor(lang, "clients"), label: t.nav.clients },
    { to: pathFor(lang, "contact"), label: t.nav.contact },
  ];

  const otherLang = lang === "id" ? "en" : "id";
  const switchTo = switchLangPath(currentPath, otherLang);

  return (
    <div className="flex min-h-screen flex-col">
      {siteConfig.showMockupNotice && (
        <div className="bg-slate-900 px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-slate-300">
          <span className="bg-accent-500/20 text-accent-400 mr-2 inline-flex items-center rounded-full px-2 py-0.5">
            {t.mockupBadge}
          </span>
          {t.openItemsNote}
        </div>
      )}

      {/* Scroll progress */}
      <div className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent">
        <div
          className="from-brand-400 via-brand-500 to-accent-400 h-full bg-gradient-to-r transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-lg"
            : "border-transparent bg-white/80 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href={pathFor(lang, "home")} aria-label="Pelangi Laundry home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {links.map((l) => {
              const isActive = l.end ? currentPath === l.to : currentPath.startsWith(l.to);
              return (
                <a
                  key={l.to}
                  href={l.to}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-brand-50 text-brand-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  {l.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
              <a
                href={lang === "id" ? currentPath : switchLangPath(currentPath, "id")}
                className={cn(
                  "rounded-full px-2.5 py-1 transition-colors",
                  lang === "id"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                )}
                hrefLang="id"
              >
                ID
              </a>
              <a
                href={lang === "en" ? currentPath : switchTo}
                className={cn(
                  "rounded-full px-2.5 py-1 transition-colors",
                  lang === "en"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                )}
                hrefLang="en"
              >
                EN
              </a>
            </div>

            <a
              href={waLink(t.waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-[#1ebe57] sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-slate-100 bg-white lg:hidden">
            <nav
              className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6"
              aria-label="Mobile"
            >
              {links.map((l) => {
                const isActive = l.end ? currentPath === l.to : currentPath.startsWith(l.to);
                return (
                  <a
                    key={l.to}
                    href={l.to}
                    className={cn(
                      "rounded-xl px-3 py-3 text-sm font-medium",
                      isActive ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-50"
                    )}
                  >
                    {l.label}
                  </a>
                );
              })}
              <a
                href={waLink(t.waMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                {t.ctaWhatsapp}
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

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
    </div>
  );
}
