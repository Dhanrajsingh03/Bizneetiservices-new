import { useEffect, useRef, useState } from 'react';
import { useBus } from '@/lib/bus';
import { WorkCardBody } from './WorkCard';
import { StopFace, STOP_COUNT } from './TravelCards';

/**
 * The travelling 3D "Growth Pass".
 *  • Takes over from the hero's featured card when the hero ends (stop 0).
 *  • Flies between [data-travel] parking spots (stops 1…6) as you scroll.
 *  • Real 3D: front + back face, a thick edge, popped-out layers, mouse tilt + glare.
 *    Each flight is a 180° flip: the back face already holds the next section's design.
 *  • Interactive while parked (buttons work), click-through while flying.
 * Desktop only (≥1024px). One scroll listener + one rAF; transforms only.
 */
const W = 260;
const H = Math.round(W / 0.78);
const EDGES = [-1.5, -0.5, 0.5, 1.5];
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);

function Face({ stop, featured }: { stop: number; featured: number }) {
  if (stop > STOP_COUNT) return null;
  if (stop === 0)
    return (
      <div className="wcard">
        <WorkCardBody index={featured} />
      </div>
    );
  return <StopFace stop={stop} />;
}

export default function Travel() {
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const faceA = useRef<HTMLDivElement>(null);
  const faceB = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0); // the stop we're leaving (or parked at)
  const featured = useBus<number>('bz:featured', 0);

  // Face A always holds the even stop, face B the odd one, of the pair {k, k+1}
  const even = k % 2 === 0 ? k : k + 1;
  const odd = k % 2 === 1 ? k : k + 1;

  useEffect(() => {
    const el = root.current;
    const c = card.current;
    const hero = document.getElementById('top');
    if (!el || !c || !hero) return;

    const html = document.documentElement;
    const mq = window.matchMedia('(min-width: 1024px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const anchors = Array.from(document.querySelectorAll<HTMLElement>('[data-travel]'));
    const rots = [0, ...anchors.map((a) => Number(a.dataset.rot || 0))];

    let raf = 0;
    let on = false;
    let lastK = 0;
    let front = -1;

    const setOn = (v: boolean) => {
      if (v === on) return;
      on = v;
      html.classList.toggle('travel-on', v);
    };

    const frame = () => {
      raf = 0;
      if (!mq.matches) return setOn(false);
      const vh = window.innerHeight;
      const vw = document.documentElement.clientWidth;
      if (hero.getBoundingClientRect().bottom - vh > 2) return setOn(false); // hero still owns the card

      const src = hero.querySelector('.work-slot[data-featured] .work-card');
      if (!src) return setOn(false);

      const rects = [src.getBoundingClientRect(), ...anchors.map((a) => a.getBoundingClientRect())];
      const cx = rects.map((r) => r.left + r.width / 2);
      const cy = rects.map((r) => r.top + r.height / 2);
      const last = rects.length - 1;
      const ARRIVE = vh * 0.75; // a stop "arrives" when its centre passes this line
      const LEAVE = vh * 0.25; // …and is left behind when its centre passes this one
      const FLY = vh * 0.4; // scroll distance of one flight

      // k = latest stop that has arrived
      let kk = 0;
      for (let i = 0; i <= last; i++) if (cy[i] <= ARRIVE) kk = i;

      // Park spot: bottom-right corner, small
      const parkW = 150;
      const park = { x: vw - 36 - parkW / 2, y: vh - 36 - parkW / 0.78 / 2, w: parkW, rot: -4 };
      const stop = (i: number, y = cy[i]) => ({ x: cx[i], y, w: rects[i].width, rot: rots[i] });

      let from = stop(kk);
      let to = from;
      let e = 0; // movement progress
      let flip = 0; // flip progress towards the next face
      let parked = false;

      const leftBy = LEAVE - cy[kk]; // px scrolled since leaving stop k
      if (leftBy > 0 && kk < last) {
        const toGo = cy[kk + 1] - ARRIVE; // px until stop k+1 arrives
        const gap = leftBy + toGo;
        const startPos = stop(kk, LEAVE);
        const endPos = stop(kk + 1, ARRIVE);
        if (gap < FLY * 3) {
          // close stops (no time to park): one direct flight with a flip
          from = startPos;
          to = endPos;
          e = flip = smooth(clamp01(leftBy / gap));
        } else if (leftBy < FLY) {
          // shrink into the corner
          from = startPos;
          to = park;
          e = smooth(leftBy / FLY);
        } else if (toGo < FLY) {
          // fly out of the corner, flipping into the next section's face
          from = park;
          to = endPos;
          e = flip = smooth(1 - toGo / FLY);
        } else {
          from = to = park;
          parked = true;
        }
      }

      const air = Math.sin(e * Math.PI);
      const lerp = (p: number, q: number) => p + (q - p) * e;
      const x = lerp(from.x, to.x) - W / 2;
      const y = lerp(from.y, to.y) - H / 2 - air * 30;
      const scale = (lerp(from.w, to.w) / W) * (1 + air * 0.06);
      const rot = lerp(from.rot, to.rot) + air * 6;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;
      el.style.setProperty('--air', air.toFixed(3));

      // 180° per stop → the back face lands on the next stop's design
      const turns = kk + (reduce ? Math.round(flip) : flip);
      c.style.setProperty('--flip', `${turns * 180}deg`);

      el.toggleAttribute('data-parked', parked);
      el.toggleAttribute('data-docked', parked || e < 0.02 || (e > 0.98 && flip === 0));
      if (kk !== lastK) {
        lastK = kk;
        setK(kk);
      }
      // Only the face turned towards the user is focusable / clickable
      const f = kk + (flip >= 0.5 ? 1 : 0);
      if (f !== front && faceA.current && faceB.current) {
        front = f;
        faceA.current.inert = f % 2 !== 0;
        faceB.current.inert = f % 2 === 0;
      }
      setOn(true);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    // Mouse tilt + glare (only while parked)
    const tilt = (ev: PointerEvent) => {
      if (ev.pointerType !== 'mouse' || !el.hasAttribute('data-docked')) return;
      const r = c.getBoundingClientRect();
      const px = clamp01((ev.clientX - r.left) / r.width);
      const py = clamp01((ev.clientY - r.top) / r.height);
      c.style.setProperty('--ty', `${(px - 0.5) * 22}deg`);
      c.style.setProperty('--tx', `${(0.5 - py) * 18}deg`);
      c.style.setProperty('--gx', `${px * 100}%`);
      c.style.setProperty('--gy', `${py * 100}%`);
      c.setAttribute('data-hover', '');
    };
    const untilt = () => {
      c.style.setProperty('--tx', '0deg');
      c.style.setProperty('--ty', '0deg');
      c.removeAttribute('data-hover');
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    mq.addEventListener('change', schedule);
    c.addEventListener('pointermove', tilt);
    c.addEventListener('pointerleave', untilt);
    const sync = window.setInterval(() => on && schedule(), 500); // hero wheel may still be moving
    schedule();

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(sync);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mq.removeEventListener('change', schedule);
      c.removeEventListener('pointermove', tilt);
      c.removeEventListener('pointerleave', untilt);
      html.classList.remove('travel-on');
    };
  }, []);

  return (
    <div ref={root} className="travel" aria-label="Growth Pass" role="complementary">
      <div className="tshadow" aria-hidden />
      <div className="tfloat">
        <div ref={card} className="tcard">
          {EDGES.map((z) => (
            <span key={z} className="tedge" style={{ transform: `translateZ(${z}px)` }} aria-hidden />
          ))}
          <div ref={faceA} className="tface">
            <Face stop={even} featured={featured} />
            <span className="tglare" aria-hidden />
          </div>
          <div ref={faceB} className="tface is-back">
            <Face stop={odd} featured={featured} />
            <span className="tglare" aria-hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
