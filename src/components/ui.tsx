import { MessageCircle, FileText, ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../utils/cn";
import { waLink } from "../data/content";

export function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-10 max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p className="text-brand-600 mb-2 text-xs font-semibold tracking-[0.16em] uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

export function WhatsAppButton({
  message,
  children,
  variant = "primary",
  className,
  icon = "chat",
  glow = false,
}: {
  message: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "dark";
  className?: string;
  icon?: "chat" | "file" | "none";
  glow?: boolean;
}) {
  const Icon = icon === "file" ? FileText : icon === "chat" ? MessageCircle : null;
  const styles = {
    primary: "bg-[#25D366] text-white shadow-md shadow-emerald-600/20 hover:bg-[#1ebe57]",
    secondary: "bg-brand-600 text-white shadow-md shadow-brand-600/25 hover:bg-brand-700",
    outline:
      "border border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50",
    dark: "bg-slate-900 text-white hover:bg-slate-800",
  }[variant];

  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition",
        styles,
        glow &&
          "shadow-[0_0_0_0_rgba(37,211,102,0.5)] hover:shadow-[0_8px_30px_-6px_rgba(37,211,102,0.55)]",
        className
      )}
    >
      {glow && (
        <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/30" />
      )}
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </a>
  );
}

export function TextLink({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={to}
      className={cn(
        "group text-brand-600 hover:text-brand-700 inline-flex items-center gap-1.5 font-medium transition",
        className
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </a>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <div className="to-brand-50 relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-slate-50 via-white">
      <div className="from-brand-100/60 pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] via-transparent to-transparent" />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div className="animate-fade-up">
          {eyebrow && (
            <p className="text-brand-600 mb-3 text-xs font-semibold tracking-[0.16em] uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {subtitle}
            </p>
          )}
        </div>
        {image && (
          <div className="animate-fade-up relative aspect-[16/10] overflow-hidden rounded-2xl shadow-xl ring-1 shadow-slate-900/10 ring-slate-900/5 delay-100">
            <img src={image} alt="" className="h-full w-full object-cover" loading="eager" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
          </div>
        )}
      </div>
    </div>
  );
}

export function StatCard({
  value,
  label,
  icon: Icon,
}: {
  value: string;
  label: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/5">
      <div className="bg-brand-50 text-brand-700 mb-3 flex h-10 w-10 items-center justify-center rounded-xl">
        {Icon ? <Icon className="h-5 w-5" /> : null}
      </div>
      <div className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {value}
      </div>
      <div className="mt-1 text-sm font-medium text-slate-500">{label}</div>
    </div>
  );
}

export function CtaBanner({
  title,
  subtitle,
  inquiryLabel,
  proposalLabel,
  inquiryMsg,
  proposalMsg,
}: {
  title: string;
  subtitle: string;
  inquiryLabel: string;
  proposalLabel: string;
  inquiryMsg: string;
  proposalMsg: string;
}) {
  return (
    <Section className="py-12 sm:py-16">
      <div className="from-brand-800 via-brand-700 shadow-brand-900/20 relative overflow-hidden rounded-3xl bg-gradient-to-br to-slate-900 px-6 py-12 text-center shadow-xl sm:px-12 sm:py-14">
        <div className="bg-brand-400/20 pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full blur-3xl" />
        <div className="bg-accent-400/10 pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="text-brand-100 mt-3 sm:text-lg">{subtitle}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton message={inquiryMsg} variant="primary">
              {inquiryLabel}
            </WhatsAppButton>
            <WhatsAppButton
              message={proposalMsg}
              variant="outline"
              icon="file"
              className="border-white/30 bg-white/10 text-white hover:border-white/40 hover:bg-white/20"
            >
              {proposalLabel}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function ClientLogo({ name }: { name: string }) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className="flex h-20 min-w-[160px] flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200/80 bg-white px-5 shadow-sm"
      title={name}
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-600">
        {initials}
      </div>
      <span className="max-w-[130px] truncate text-center text-xs font-semibold text-slate-700">
        {name}
      </span>
    </div>
  );
}

export function ClientMarquee({ names }: { names: string[] }) {
  const loop = [...names, ...names];
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 to-transparent sm:w-20" />
      <div className="animate-marquee flex w-max gap-4 py-2">
        {loop.map((name, i) => (
          <ClientLogo key={`${name}-${i}`} name={name} />
        ))}
      </div>
    </div>
  );
}
