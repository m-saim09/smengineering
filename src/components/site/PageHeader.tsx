import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb?: { label: string; to?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden gradient-navy text-white">
      <div className="grid-blueprint absolute inset-0 opacity-50" />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[var(--electric)]/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <div className="container-x relative pt-16 pb-20 md:pt-24 md:pb-28">
        {breadcrumb && (
          <nav className="flex items-center gap-1.5 text-xs text-white/60 mb-6">
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {b.to ? <Link to={b.to} className="hover:text-white">{b.label}</Link> : <span className="text-white/80">{b.label}</span>}
                {i < breadcrumb.length - 1 && <ChevronRight className="h-3 w-3" />}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--gold)] mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)] animate-pulse-dot" /> {eyebrow}
          </div>
        )}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.05]">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-base md:text-lg text-white/75 leading-relaxed">{description}</p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
