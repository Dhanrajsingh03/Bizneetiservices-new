import type { CSSProperties } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '@/data/site';
import { FaqStop } from './TravelCards';

// Native <details>: zero JS, answers stay in the HTML for Google (FAQPage schema mirrors this list).
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ink-50 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div data-reveal="up" className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-600">FAQ</p>
          <h2 id="faq-title" className="font-display mt-3 text-4xl font-extrabold leading-tight text-ink-950 sm:text-5xl">
            Questions, <span className="text-primary-500">answered.</span>
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-600">
            Still curious? Call us or drop a message — a real person from our Patna team will reply.
          </p>
          <FaqStop />
        </div>

        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <details
              key={f.q}
              data-reveal="up"
              style={{ '--d': `${i * 60}ms` } as CSSProperties}
              className="group rounded-2xl border border-ink-950/10 bg-white px-6 open:border-primary-500/40 open:shadow-[0_16px_40px_-24px_rgba(249,93,21,0.5)]"
              open={i === 0}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5">
                <h3 className="font-display text-base font-bold text-ink-950 sm:text-lg">{f.q}</h3>
                <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-50 text-ink-700 transition-transform duration-300">
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </summary>
              <p className="pb-6 pr-10 text-[15px] leading-relaxed text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
