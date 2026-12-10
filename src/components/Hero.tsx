import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_WORK, WA_AUDIT, waLink } from '@/data/site';
import { emit, useBus } from '@/lib/bus';
import { WorkCardBody } from './WorkCard';
import HeroFloats from './HeroFloats';
import { useScrollProgress } from '@/hooks/useScrollAnimation';

const N = HERO_WORK.length; // 12 cards on a full ring → 5 visible on the top semicircle
const STEP = 360 / N; // 30°
const SCROLL_STEPS = 4; // cards the wheel turns while scrolling through the hero
const pad = (n: number) => String(n).padStart(2, '0');
const v = (vars: Record<string, string | number>) => vars as CSSProperties;

// Card i sits at angle i*STEP. Clockwise rotation (left → right) brings i = N-1, N-2… to the top,
// so card i shows item (N - i) % N and the featured sequence reads 1, 2, 3…
const itemForCard = (i: number) => (N - i) % N;
const cardForRotation = (rot: number) => (((-Math.round(rot / STEP)) % N) + N) % N;
const wrap180 = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;


export default function Hero() {
  const wheel = useRef<HTMLDivElement>(null);
  const s = useRef({ cur: 0, target: 0, scrollRot: 0, manual: 0, featured: 0, ready: false, raf: 0, last: 0, held: false });

  // ---- core: lerp current rotation towards target, write ONE css var ----
  const apply = () => {
    const st = s.current;
    const w = wheel.current;
    if (!w) return;
    w.style.setProperty('--rot', `${st.cur.toFixed(3)}deg`);
    if (!st.ready) return;
    const f = cardForRotation(st.cur);
    if (f !== st.featured) {
      w.children[st.featured]?.removeAttribute('data-featured');
      w.children[f]?.setAttribute('data-featured', '');
      st.featured = f;
      emit('bz:featured', itemForCard(f)); // the travelling card mirrors this card
    }
  };
  const loop = () => {
    const st = s.current;
    st.raf = 0;
    const d = st.target - st.cur;
    st.cur = Math.abs(d) < 0.02 ? st.target : st.cur + d * 0.11;
    apply();
    if (st.cur !== st.target) st.raf = requestAnimationFrame(loop);
  };
  const retarget = () => {
    const st = s.current;
    st.target = st.scrollRot + st.manual;
    if (!st.raf) st.raf = requestAnimationFrame(loop);
  };
  const nudge = (deg: number) => {
    s.current.manual += deg;
    s.current.last = performance.now();
    retarget();
  };
  const goToCard = (i: number) => nudge(wrap180(-i * STEP - s.current.target));

  // ---- scroll: rotate in steps (hold → turn → hold), fade the copy ----
  const section = useScrollProgress<HTMLElement>((p) => {
    // once the travelling card has taken over, the wheel settles on the card it left from and holds still
    const st = s.current;
    if (document.documentElement.classList.contains('travel-on')) {
      if (!st.held && st.ready) {
        st.held = true;
        st.manual = Math.round(st.cur / STEP) * STEP - st.scrollRot;
        retarget();
      }
      return;
    }
    st.held = false;
    const x = p * SCROLL_STEPS;
    const frac = x - Math.floor(x);
    const t = Math.min(1, Math.max(0, (frac - 0.3) / 0.4));
    s.current.scrollRot = STEP * (Math.floor(x) + t * t * (3 - 2 * t));
    if (s.current.ready) retarget();
  });

  // ---- intro + autoplay ----
  useEffect(() => {
    const st = s.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = () => {
      st.ready = true;
      wheel.current?.setAttribute('data-ready', '');
      retarget();
    };
    // wait for the page loader (index.html) to lift before the intro starts
    let intro = 0;
    const begin = () => (intro = window.setTimeout(start, reduce ? 0 : 2000));
    const loading = document.documentElement.classList.contains('is-loading');
    if (loading) window.addEventListener('bz:loaded', begin, { once: true });
    else begin();

    let inView = true;
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      section.current?.toggleAttribute('data-paused', !inView);
    });
    if (section.current) io.observe(section.current);

    const auto = window.setInterval(() => {
      if (reduce || !st.ready || !inView || document.hidden) return;
      if (document.documentElement.classList.contains('travel-on')) return;
      if (performance.now() - st.last < 5000) return; // user interacted recently
      if (wheel.current?.matches(':hover')) return;
      st.manual += STEP;
      retarget();
    }, 3800);

    return () => {
      clearTimeout(intro);
      window.removeEventListener('bz:loaded', begin);
      clearInterval(auto);
      io.disconnect();
      cancelAnimationFrame(st.raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- drag / swipe (horizontal only; vertical stays native scroll) ----
  const drag = useRef<{ x: number; manual: number; moved: boolean } | null>(null);

  return (
    <section ref={section} id="top" aria-labelledby="hero-title" className="hero">
      <div className="hero-sticky">
        <div className="hero-bg" aria-hidden />
        <HeroFloats />

        <div className="hero-copy">
          <p className="hero-eyebrow fade-up" style={v({ '--d': '0ms' })}>
            <span className="hero-dot" /> Digital Marketing Agency in Patna
          </p>
          <h1 id="hero-title" className="hero-title">
            {['Growth', 'is', 'not', 'luck.'].map((w, i) => (
              <span key={w}>
                <span className="word-lift">
                  <span style={v({ '--wd': `${100 + i * 80}ms` })}>{w}</span>
                </span>{' '}
              </span>
            ))}
            <br />
            {['We', 'engineer', 'it.'].map((w, i) => (
              <span key={w}>
                <span className="word-lift">
                  <span className="text-primary-500" style={v({ '--wd': `${420 + i * 80}ms` })}>
                    {w}
                  </span>
                </span>
                {i < 2 ? ' ' : ''}
              </span>
            ))}
          </h1>
        </div>

        <div
          className="hero-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="What we create for brands"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              nudge(e.key === 'ArrowRight' ? STEP : -STEP);
            }
          }}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            drag.current = { x: e.clientX, manual: s.current.manual, moved: false };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 6) d.moved = true;
            if (!d.moved) return;
            s.current.manual = d.manual + dx * 0.12;
            s.current.last = performance.now();
            retarget();
          }}
          onPointerUp={() => {
            const d = drag.current;
            drag.current = null;
            if (!d?.moved) return;
            const st = s.current;
            st.manual = Math.round((st.scrollRot + st.manual) / STEP) * STEP - st.scrollRot;
            retarget();
          }}
          onPointerCancel={() => (drag.current = null)}
          onClickCapture={(e) => {
            // a drag should not count as a click on a card
            if ((e.target as HTMLElement).closest('.work-card') && performance.now() - s.current.last < 150) e.stopPropagation();
          }}
        >
          <div className="wheel-intro">
            <div ref={wheel} className="wheel" style={v({ '--rot': '0deg' })}>
              {Array.from({ length: N }, (_, i) => {
                const item = HERO_WORK[itemForCard(i)];
                return (
                  <div
                    key={i}
                    className="work-slot"
                    style={v({ '--a': `${i * STEP}deg`, '--i': Math.min(i, N - i) })}
                    {...(i === 0 ? { 'data-featured': '' } : {})}
                  >
                    <button
                      type="button"
                      className="work-card wcard"
                      aria-label={`${item.tag}: ${item.title}`}
                      onClick={() => {
                        // the card in front opens WhatsApp about that service; others rotate to the front first
                        if (s.current.ready && s.current.featured === i)
                          window.open(waLink(`Hi Bizneeti! I’m interested in ${item.tag} — ${item.title}`), '_blank', 'noopener,noreferrer');
                        else goToCard(i);
                      }}
                    >
                      <WorkCardBody index={itemForCard(i)} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="hero-bottom fade-up" style={v({ '--d': '900ms' })}>
          <HeroNow onPrev={() => nudge(-STEP)} onNext={() => nudge(STEP)} />
          <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="hero-cta">
            <span className="hero-cta-fill" aria-hidden />
            <span className="hero-cta-text">
              Get my free growth audit
              <small>Reply within 24 hours</small>
            </span>
            <span className="hero-cta-icon" aria-hidden>
              <ArrowUpRight />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** Live readout of the featured card: number, service, title + a 12-tick progress rail. */
function HeroNow({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  const idx = useBus<number>('bz:featured', 0);
  const item = HERO_WORK[idx];
  return (
    <div className="hero-now">
      <button type="button" onClick={onPrev} aria-label="Previous work">
        <ArrowLeft />
      </button>
      <div className="hero-now-body">
        <p className="hero-now-top">
          <b key={idx}>{pad(idx + 1)}</b>
          <span key={`t${idx}`}>{item.tag}</span>
        </p>
        <span className="hero-rail" aria-hidden>
          {HERO_WORK.map((_, i) => (
            <i key={i} className={i === idx ? 'is-on' : i < idx ? 'is-past' : ''} />
          ))}
        </span>
      </div>
      <button type="button" onClick={onNext} aria-label="Next work">
        <ArrowRight />
      </button>
    </div>
  );
}
