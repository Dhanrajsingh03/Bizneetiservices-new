import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ScanSearch, Map as MapIcon, Rocket, TrendingUp } from 'lucide-react';
import { PROCESS } from '@/data/site';
import { ProcessStop } from './TravelCards';
import { emit } from '@/lib/bus';

const ICONS = [ScanSearch, MapIcon, Rocket, TrendingUp];

export default function Process() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement | null>(null);

  // Highlight the step that crosses the middle of the viewport
  useEffect(() => {
    const list = listRef.current;
    if (!list || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    list.querySelectorAll('[data-step]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Let the travelling card show the live step
  useEffect(() => emit('bz:step', active), [active]);

  const progress = (active + 1) / PROCESS.length;

  return (
    <section id="process" aria-labelledby="process-title" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Sticky growth meter */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-reveal="up">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-600">How we work</p>
            <h2 id="process-title" className="font-display mt-3 text-4xl font-extrabold leading-tight text-ink-950 sm:text-5xl">
              From first audit to <span className="text-primary-500">full-scale growth.</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-600">
              Four clear stages. No guesswork, no black boxes — just a funnel that gets sharper every week.
            </p>
          </div>

          <ProcessStop />
        </div>

        {/* Steps */}
        <ol ref={listRef} className="relative">
          <span className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-ink-950/10" aria-hidden />
          <span
            className="absolute left-[1.4rem] top-6 w-px origin-top bg-primary-500 transition-transform duration-700 ease-out"
            style={{ bottom: '1.5rem', transform: `scaleY(${progress})` }}
            aria-hidden
          />
          {PROCESS.map((p, i) => {
            const StepIcon = ICONS[i];
            const on = i <= active;
            return (
              <li key={p.title} data-step={i} className="relative pb-14 pl-16 last:pb-0 lg:flex lg:min-h-[52vh] lg:items-center lg:pb-0">
                <span
                  className={`absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border-2 transition-colors duration-500 lg:top-1/2 lg:-translate-y-1/2 ${
                    on ? 'border-primary-500 bg-primary-500 text-white' : 'border-ink-950/15 bg-white text-ink-400'
                  }`}
                  aria-hidden
                >
                  <StepIcon className="h-5 w-5" />
                </span>
                <div data-reveal="right" style={{ '--d': '80ms' } as CSSProperties}>
                  <div className={`transition-opacity duration-500 ${i === active ? 'lg:opacity-100' : 'lg:opacity-40'}`}>
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-600">
                      Step {String(i + 1).padStart(2, '0')} · {p.kicker}
                    </p>
                    <h3 className="font-display mt-2 text-3xl font-extrabold text-ink-950 sm:text-4xl">{p.title}</h3>
                    <p className="mt-3 max-w-md text-base leading-relaxed text-ink-600">{p.desc}</p>
                    <p className="mt-5 inline-flex rounded-full bg-primary-50 px-3.5 py-1.5 text-xs font-semibold text-primary-700">
                      {p.metric}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
