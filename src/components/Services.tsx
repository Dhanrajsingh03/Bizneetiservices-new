import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Search, Megaphone, Share2, PenLine, MonitorSmartphone, Palette, ArrowUpRight } from 'lucide-react';
import { SERVICES, waLink, type ServiceKey } from '@/data/site';
import { ServicesStop } from './TravelCards';

const ICONS: Record<ServiceKey, LucideIcon> = {
  seo: Search,
  ads: Megaphone,
  social: Share2,
  content: PenLine,
  web: MonitorSmartphone,
  brand: Palette,
};

// Bento layout on large screens: wide cards zig-zag (2+1 / 1+2 / 2+1)
const WIDE = new Set([0, 3, 4]);

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-ink-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <div data-reveal="up">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-600">What we do</p>
              <h2 id="services-title" className="font-display mt-3 text-4xl font-extrabold leading-tight text-ink-950 sm:text-5xl">
                Digital marketing services, <span className="text-primary-500">under one roof.</span>
              </h2>
            </div>
            <p data-reveal="up" style={{ '--d': '120ms' } as CSSProperties} className="mt-5 max-w-lg text-base leading-relaxed text-ink-600">
              From ranking on Google to running ads that pay for themselves — one team, one strategy, one goal:
              measurable growth for your business.
            </p>
          </div>
          <ServicesStop />
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.key];
            const dark = i === 0;
            return (
              <article
                key={s.key}
                data-reveal="tilt"
                style={{ '--d': `${(i % 3) * 110}ms` } as CSSProperties}
                className={`group relative overflow-hidden rounded-3xl border p-7 transition-[box-shadow,border-color] duration-300 sm:p-8 ${
                  WIDE.has(i) ? 'lg:col-span-2' : ''
                } ${
                  dark
                    ? 'border-ink-950 bg-ink-950 text-white'
                    : 'border-ink-950/10 bg-white hover:border-primary-500/50 hover:shadow-[0_24px_48px_-24px_rgba(249,93,21,0.45)]'
                }`}
              >
                <span
                  className={`text-outline font-display pointer-events-none absolute -right-2 -top-6 select-none text-[7rem] font-extrabold leading-none ${
                    dark ? 'text-white/10' : 'text-ink-950/[0.07]'
                  }`}
                  aria-hidden
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div
                  className={`relative flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${
                    dark ? 'bg-primary-500' : 'bg-ink-950'
                  }`}
                >
                  <Icon className={`h-6 w-6 ${dark ? 'text-white' : 'text-primary-400'}`} aria-hidden />
                </div>

                <h3 className={`font-display relative mt-6 text-xl font-bold sm:text-2xl ${dark ? 'text-white' : 'text-ink-950'}`}>
                  {s.title}
                </h3>
                <p className={`relative mt-3 max-w-xl text-sm leading-relaxed sm:text-[15px] ${dark ? 'text-white/70' : 'text-ink-600'}`}>
                  {s.desc}
                </p>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        dark ? 'bg-white/10 text-white/85' : 'bg-ink-50 text-ink-700'
                      }`}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(`Hi Bizneeti! I’d like a quote for ${s.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative mt-7 inline-flex items-center gap-1 text-sm font-semibold ${
                    dark ? 'text-primary-400 hover:text-primary-300' : 'text-primary-600 hover:text-primary-700'
                  }`}
                >
                  Get a quote<span className="sr-only"> for {s.title}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
