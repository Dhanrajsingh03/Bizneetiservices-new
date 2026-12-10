import { useEffect, useRef, useState } from 'react';

/**
 * One IntersectionObserver for the whole page: every element with
 * [data-reveal] gets [data-shown] the first time it scrolls into view.
 * Attributes (not className) are used so React re-renders never wipe them.
 */
export function useRevealAll() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-shown', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => io.observe(el));
    // Also pick up [data-reveal] elements added later (hot reload, lazily rendered parts)
    const mo = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches('[data-reveal]:not([data-shown])')) io.observe(n);
          n.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])').forEach((el) => io.observe(el));
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

/* ------------------------------------------------------------------
   Shared scroll engine: ONE passive scroll listener + ONE rAF per frame
   for every scroll-linked element on the page. Writes a single CSS
   variable (--p, 0→1) so animations run in CSS, not React renders.
------------------------------------------------------------------- */
type Tracked = { el: HTMLElement; onUpdate?: (p: number) => void };
const tracked = new Set<Tracked>();
let frame = 0;

function measure() {
  frame = 0;
  const vh = window.innerHeight;
  tracked.forEach((t) => {
    const r = t.el.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 2) return; // far off-screen: skip work
    // Progress through a "sticky" section: 0 when its top hits the viewport top,
    // 1 when its bottom reaches the viewport bottom.
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    t.el.style.setProperty('--p', p.toFixed(4));
    t.onUpdate?.(p);
  });
}
const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(measure);
};

export function useScrollProgress<T extends HTMLElement>(onUpdate?: (p: number) => void) {
  const ref = useRef<T | null>(null);
  const cb = useRef(onUpdate);
  cb.current = onUpdate;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const item: Tracked = { el, onUpdate: (p) => cb.current?.(p) };
    tracked.add(item);
    if (tracked.size === 1) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
    }
    onScroll();
    return () => {
      tracked.delete(item);
      if (!tracked.size) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    };
  }, []);

  return ref;
}

/** True once the element has entered the viewport (fires once). */
export function useInView<T extends HTMLElement>(threshold = 0.3) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/**
 * Count-up number. Server/prerendered HTML contains the real final value
 * (good for SEO and no-JS). On the client it resets to 0 while off-screen,
 * then counts up when `start` becomes true.
 */
export function useCountUp(target: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(target);
  const armed = useRef(false);

  useEffect(() => {
    if (start) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      armed.current = true;
      setValue(0);
    }
  }, [start]);

  useEffect(() => {
    if (!start || !armed.current) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);

  return value;
}
