import type { LucideIcon } from 'lucide-react';
import { Instagram, Linkedin, Facebook, Youtube, ArrowUp, MapPin, Phone, Mail } from 'lucide-react';
import { NAV, SERVICES, SITE, WA_AUDIT, waLink } from '@/data/site';
import Logo from './Logo';

const SOCIAL_ICONS: Record<string, LucideIcon> = { Instagram, LinkedIn: Linkedin, Facebook, YouTube: Youtube };

export default function Footer() {
  const a = SITE.address;
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white">
      <div className="bg-dots-light absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        {/* Big CTA line */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
          <p className="font-display max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Let&rsquo;s make your brand <span className="text-primary-500">impossible to scroll past.</span>
          </p>
          <a
            href={WA_AUDIT}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary-500 px-7 py-4 font-semibold text-white transition-colors hover:bg-primary-600"
          >
            Start your free audit
          </a>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" aria-label="Bizneeti Services — back to top">
              <Logo dark />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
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
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-primary-500 hover:bg-primary-500 hover:text-white"
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-primary-400">Explore</h2>
            <ul className="mt-5 space-y-3">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-sm text-white/70 transition-colors hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-primary-400">Services</h2>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.key}>
                  <a
                    href={waLink(`Hi Bizneeti! I’d like a quote for ${s.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic">
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-primary-400">Visit &amp; call</h2>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li>
                <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" aria-hidden />
                  <span>
                    {a.street}, {a.city}, {a.region} {a.postalCode}
                  </span>
                </a>
              </li>
              {SITE.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="flex items-center gap-3 hover:text-white">
                    <Phone className="h-4 w-4 shrink-0 text-primary-500" aria-hidden />
                    {p.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-white">
                  <Mail className="h-4 w-4 shrink-0 text-primary-500" aria-hidden />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 sm:flex-row">
          <p className="text-xs text-white/50">
            &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Bizneeti Services. All rights reserved.
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white transition-colors hover:bg-primary-600"
          >
            <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
