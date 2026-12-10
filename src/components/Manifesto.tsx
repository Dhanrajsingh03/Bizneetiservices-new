import type { CSSProperties } from 'react';
import { useScrollProgress } from '@/hooks/useScrollAnimation';
import { ManifestoStop } from './TravelCards';

// Scroll-scrubbed statement: words light up one by one as you scroll.
// One CSS variable (--p) drives every word — no per-word JS.
const TEXT =
  'We don’t chase likes. We build marketing systems that turn *strangers* into *customers* — and customers into *fans.*';

const words = TEXT.split(' ').map((w) => ({ text: w.replace(/\*/g, ''), accent: w.includes('*') }));

export default function Manifesto() {
  const ref = useScrollProgress<HTMLElement>();

  return (
    <section ref={ref} aria-label="Our philosophy" className="manifesto">
      <div className="manifesto-sticky">
        <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-600">Our philosophy</p>
        <p className="manifesto-text font-display" style={{ '--n': words.length } as CSSProperties}>
          {words.map((w, i) => (
            <span key={i}>
              <span className={`mw ${w.accent ? 'is-accent' : ''}`} style={{ '--i': i } as CSSProperties}>
                {w.text}
              </span>{' '}
            </span>
          ))}
        </p>
        <div className="manifesto-bar" aria-hidden>
          <span />
        </div>
        </div>
        <ManifestoStop />
      </div>
    </section>
  );
}
