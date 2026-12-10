import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowUpRight, Check, Clock, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { OFFERS, SITE, inr, waLink } from '@/data/site';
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
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          // on desktop the travelling card turns into the first package card and switches it on itself
          if (e.target.matches('[data-morph="in"]') && document.documentElement.classList.contains('travel-on')) return;
          e.target.setAttribute('data-on', '');
        }),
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
        // --shut: the next card is closing into the travelling card, so this one comes back to full size
        const shut = parseFloat(cards[i + 1].style.getPropertyValue('--shut')) || 0;
        const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height)) * (1 - shut);
        cards[i].style.setProperty('--cover', p.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    // pointer spotlight + slight demo parallax (mouse only, one listener, CSS vars)
    let pr = 0;
    let pe: PointerEvent | null = null;
    const paint = () => {
      pr = 0;
      const ev = pe;
      if (!ev) return;
      const inner = (ev.target as Element).closest?.('.ps-inner') as HTMLElement | null;
      if (!inner) return;
      const r = inner.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width;
      const py = (ev.clientY - r.top) / r.height;
      inner.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      inner.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      inner.style.setProperty('--dx', (px - 0.5).toFixed(3));
      inner.style.setProperty('--dy', (py - 0.5).toFixed(3));
    };
    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== 'mouse') return;
      pe = ev;
      if (!pr) pr = requestAnimationFrame(paint);
    };
    el.addEventListener('pointermove', onMove, { passive: true });

    if (!reduce) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      window.addEventListener('bz:stack', onScroll);
      frame();
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pr);
      el.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('bz:stack', onScroll);
    };
  }, []);

  const from = Math.min(...OFFERS.map((o) => o.price));

  return (
    <section id="packages" aria-labelledby="packages-title" className="ps">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div>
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
        </div>

        <div ref={stack} className="ps-stack">
          {OFFERS.map((o, i) => (
            <article
              key={o.key}
              className={`ps-card ${THEMES[i % THEMES.length]}`}
              style={v({ '--i': i })}
              aria-labelledby={`ps-${o.key}`}
              // the travelling card grows into the first card and shrinks back out of the last one
              {...(i === 0 ? { 'data-morph': 'in' } : i === OFFERS.length - 1 ? { 'data-morph': 'out' } : {})}
            >
              <div className="ps-inner">
                <span className="ps-ghost" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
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
                      <span>
                        <sup>₹</sup>
                        {o.price.toLocaleString('en-IN')}
                      </span>
                    </p>
                    <div className="ps-actions">
                      <a href={ask(o.name, o.price)} target="_blank" rel="noopener noreferrer" className="ps-cta">
                        <span>Get started on WhatsApp</span>
                        <ArrowUpRight aria-hidden />
                      </a>
                      <a href={`tel:${SITE.phones[0].tel}`} className="ps-call" aria-label={`Call ${SITE.phones[0].display}`}>
                        <Phone aria-hidden />
                      </a>
                    </div>
                    <p className="ps-trust">
                      <span>
                        <ShieldCheck aria-hidden /> Free consultation
                      </span>
                      <span>
                        <Clock aria-hidden /> Reply within 24 hours
                      </span>
                    </p>
                  </div>
                </div>
                <OfferDemo k={o.key} />
              </div>
            </article>
          ))}
          {/* desktop: sticky room where the last card closes back into the travelling card */}
          <div className="ps-hold" aria-hidden />
        </div>
      </div>
    </section>
  );
}
