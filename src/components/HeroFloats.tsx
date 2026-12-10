import { useEffect, useRef, type CSSProperties } from 'react';
import { Search, MousePointerClick, Heart, Play, MapPin, TrendingUp, Hash, AtSign } from 'lucide-react';

/**
 * Small floating marketing tags around the hero headline (≥1280px only).
 * Gentle bob loop + mouse parallax (one pointermove → two CSS vars) + hover pop.
 * Decorative only (aria-hidden). Transforms only.
 */
const ITEMS = [
  // left side
  { icon: Search, label: 'SEO', x: '9%', y: '24%', depth: 26, r: -6 },
  { icon: Hash, x: '21%', y: '17%', depth: 14, r: 8, dot: true },
  { icon: Heart, label: '2.4k', x: '17%', y: '37%', depth: 34, r: 5 },
  { icon: MapPin, label: 'Near me', x: '6%', y: '46%', depth: 18, r: -3 },
  // right side
  { icon: MousePointerClick, label: 'Google Ads', x: '88%', y: '22%', depth: 24, r: 6 },
  { icon: AtSign, x: '78%', y: '15%', depth: 12, r: -8, dot: true },
  { icon: Play, label: 'Reels', x: '82%', y: '36%', depth: 32, r: -5 },
  { icon: TrendingUp, label: 'Leads', x: '93%', y: '45%', depth: 20, r: 4 },
];

export default function HeroFloats() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || !fine || reduce) return;
    let raf = 0;
    let mx = 0;
    let my = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          el.style.setProperty('--mx', mx.toFixed(3));
          el.style.setProperty('--my', my.toFixed(3));
        });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <div ref={root} className="hf" aria-hidden>
      {ITEMS.map((it, i) => (
        <span
          key={i}
          className="hf-item"
          style={{ left: it.x, top: it.y, '--depth': it.depth, '--r': `${it.r}deg`, '--k': i } as CSSProperties}
        >
          <span className={`hf-pill ${it.dot ? 'is-dot' : ''} ${i % 3 === 0 ? 'is-hot' : ''}`}>
            <it.icon />
            {it.label && <span>{it.label}</span>}
          </span>
        </span>
      ))}
    </div>
  );
}
