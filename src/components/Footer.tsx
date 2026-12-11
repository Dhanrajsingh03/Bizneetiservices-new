import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Instagram, Linkedin, Facebook, Youtube, ArrowUp, MapPin, Phone, Mail } from 'lucide-react';
import { NAV, SERVICES, SITE, waLink } from '@/data/site';
import Logo from './Logo';

const SOCIAL_ICONS: Record<string, LucideIcon> = { Instagram, LinkedIn: Linkedin, Facebook, YouTube: Youtube };

export default function Footer() {
  const a = SITE.address;

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white">
      <div className="bg-dots-light pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1.15fr_1.2fr] lg:gap-12">
          <div data-reveal="up">
            <a href="#top" aria-label="Bizneeti Services — back to top" className="inline-flex">
              <Logo dark />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">
              Results-driven digital marketing agency in Patna, Bihar. Marketing measured in revenue, not likes.
            </p>
            <ul className="mt-6 flex gap-2.5">
              {SITE.socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.label];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Bizneeti Services on ${s.label}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:border-primary-500 hover:bg-primary-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Footer" data-reveal="up" style={{ '--d': '100ms' } as CSSProperties}>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-primary-400">Explore</h2>
            <ul className="mt-5 space-y-3">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block text-sm text-white/65 transition duration-200 hover:translate-x-1 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div data-reveal="up" style={{ '--d': '200ms' } as CSSProperties}>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-primary-400">Services</h2>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.key}>
                  <a
                    href={waLink(`Hi Bizneeti! I’d like a quote for ${s.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm text-white/65 transition duration-200 hover:translate-x-1 hover:text-white"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <address data-reveal="up" style={{ '--d': '300ms' } as CSSProperties} className="not-italic">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-primary-400">Contact</h2>
            <ul className="mt-5 space-y-4 text-sm text-white/65">
              <li>
                <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 transition-colors hover:text-white">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-500 transition-transform group-hover:-translate-y-0.5" aria-hidden />
                  <span>{a.street}, {a.city}, {a.region} {a.postalCode}</span>
                </a>
              </li>
              {SITE.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="group flex items-center gap-3 transition-colors hover:text-white">
                    <Phone className="h-4 w-4 shrink-0 text-primary-500 transition-transform group-hover:-translate-y-0.5" aria-hidden />
                    {p.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${SITE.email}`} className="group flex items-center gap-3 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 shrink-0 text-primary-500 transition-transform group-hover:-translate-y-0.5" aria-hidden />
                  <span className="break-all">{SITE.email}</span>
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-white/45">
            &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Bizneeti Services. All rights reserved.
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="group flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white transition duration-300 hover:-translate-y-1 hover:bg-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
          >
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
