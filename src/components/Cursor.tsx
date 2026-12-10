import { useEffect, useRef } from 'react';

/**
 * Custom cursor for mouse users only (no effect on touch devices or reduced-motion).
 * Dot follows instantly; ring trails with a lerp. Grows over links/buttons.
 * Pure transforms, one rAF while moving.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce || !dot.current || !ring.current) return;

    const html = document.documentElement;
    const d = dot.current;
    const r = ring.current;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;

    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      html.classList.add('cursor-on');
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const field = t?.closest('input, textarea, select');
      const link = t?.closest('a, button, summary, label, [role="button"]');
      r.dataset.state = field ? 'hidden' : link ? 'link' : '';
      d.dataset.state = field ? 'hidden' : '';
    };
    const leave = () => html.classList.remove('cursor-on');
    const down = () => r.classList.add('is-down');
    const up = () => r.classList.remove('is-down');

    html.classList.add('has-cursor');
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove('has-cursor', 'cursor-on');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}
