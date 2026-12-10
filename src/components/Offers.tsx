import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { OFFERS, inr, waLink } from '@/data/site';
import { OffersStop } from './TravelCards';
import OfferDemo from './OfferDemo';

/**
 * Growth packages — "scroll stack".
 * Each package is a full-width card that sticks; the next one slides over it while the one
 * underneath shrinks and dims (one scroll listener → one CSS var per card, transforms only).
 * Each card's live demo starts when the card arrives. Phones get a plain list (no sticky).
 */
const v = (o: Record<string, string | number>) => o as CSSProperties;
const ask = (name: string, price: number) =>
  waLink(`Hi Bizneeti! I’m interested in ${name} (starting at ${inr(price)}). Please share the details.`);
const THEMES = ['is-ink', 'is-orange', 'is-white', 'is-peach'];

export default function Offers() {
  const stack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stack.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>('.ps-card'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // demos play when their card arrives
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.setAttribute('data-on', '')),
      { threshold: 0.35 }
    );
    cards.forEach((c) => io.observe(c));

    // stack depth: card i shrinks/dims as card i+1 covers it
    let raf = 0;
    const frame = () => {
      raf = 0;
      for (let i = 0; i < cards.length - 1; i++) {
        const a = cards[i].getBoundingClientRect();
        const b = cards[i + 1].getBoundingClientRect();
        const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
        cards[i].style.setProperty('--cover', p.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    if (!reduce) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      frame();
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const from = Math.min(...OFFERS.map((o) => o.price));

  return (
    <section id="packages" aria-labelledby="packages-title" className="ps">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div>
            <div data-reveal="up">
              <p className="ps-kicker">
                <span className="ps-dot" /> Growth packages
              </p>
              <h2 id="packages-title" className="font-display mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-ink-950 sm:text-4xl lg:text-[2.75rem]">
                Pick a plan.
                <br />
                <span className="ps-shine">Start growing from {inr(from)}.</span>
              </h2>
            </div>
            <p data-reveal="up" style={v({ '--d': '120ms' })} className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-600">
              Clear starting prices for every stage of your business. Scroll through the packages and start on WhatsApp in
              one tap.
            </p>
          </div>
          <OffersStop />
        </div>

        <div ref={stack} className="ps-stack">
          {OFFERS.map((o, i) => (
            <article key={o.key} className={`ps-card ${THEMES[i % THEMES.length]}`} style={v({ '--i': i })} aria-labelledby={`ps-${o.key}`}>
              <div className="ps-inner">
                <div className="ps-info">
                  <p className="ps-top">
                    <span className="ps-no">{String(i + 1).padStart(2, '0')}</span>
                    <span className="ps-tag">
                      {i === 0 && <Sparkles aria-hidden />} {o.kicker}
                    </span>
                    {i === 0 && <span className="ps-new">New</span>}
                  </p>
                  <h3 id={`ps-${o.key}`} className="ps-name">
                    {o.name}
                  </h3>
                  <p className="ps-desc">{o.desc}</p>
                  <ul className="ps-points">
                    {o.points.map((p, j) => (
                      <li key={p} style={v({ '--j': j })}>
                        <Check aria-hidden /> {p}
                      </li>
                    ))}
                  </ul>
                  <div className="ps-buy">
                    <p className="ps-price">
                      <small>Starting at</small>
                      <span>{inr(o.price)}</span>
                    </p>
                    <a href={ask(o.name, o.price)} target="_blank" rel="noopener noreferrer" className="ps-cta">
                      <span>Get started on WhatsApp</span>
                      <ArrowUpRight aria-hidden />
                    </a>
                  </div>
                </div>
                <OfferDemo k={o.key} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
