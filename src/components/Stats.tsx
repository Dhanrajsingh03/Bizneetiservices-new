import type { CSSProperties } from 'react';
import { STATS } from '@/data/site';
import { useCountUp, useInView } from '@/hooks/useScrollAnimation';
import { StatsStop } from './TravelCards';

function Stat({ value, suffix, label, start, i }: (typeof STATS)[number] & { start: boolean; i: number }) {
  const n = useCountUp(value, start, 1400 + i * 150);
  return (
    <div data-reveal="up" style={{ '--d': `${i * 110}ms` } as CSSProperties} className="border-l border-ink-950/10 pl-5 sm:pl-6">
      <p className="font-display text-5xl font-extrabold tabular-nums text-ink-950 sm:text-6xl">
        {n}
        <span className="text-primary-500">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-ink-600">{label}</p>
    </div>
  );
}

export default function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35);

  return (
    <section id="results" aria-labelledby="results-title" className="relative overflow-hidden bg-white py-24 text-ink-950 sm:py-28">
      <div className="bg-grid bg-grid-fade absolute inset-0" aria-hidden />
      <div data-reveal="up" className="pointer-events-none absolute inset-0" aria-hidden>
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M-20 360 C200 350 300 300 450 290 S700 200 820 170 S1050 60 1220 30"
            fill="none"
            stroke="#f95d15"
            strokeOpacity="0.25"
            strokeWidth="3"
            className="draw-on-reveal"
            style={{ '--len': 1500 } as CSSProperties}
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between gap-12">
        <div data-reveal="up" className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-600">Results</p>
          <h2 id="results-title" className="font-display mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
            Numbers, not noise.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-600">
            We measure marketing in leads, sales and revenue — and we report it to you every single week.
          </p>
        </div>
        <StatsStop />
        </div>

        <div ref={ref} className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Stat key={s.label} {...s} start={inView} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
