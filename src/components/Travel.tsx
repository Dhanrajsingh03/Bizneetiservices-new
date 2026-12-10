import { useEffect, useRef, useState } from 'react';
import { useBus } from '@/lib/bus';
import { WorkCardBody } from './WorkCard';
import { StopFace, STOP_COUNT } from './TravelCards';

/**
 * The travelling 3D "Growth Pass".
 *  • Takes over from the hero's featured card when the hero ends.
 *  • Flies between [data-travel] parking spots as you scroll, flipping 180° into each section's face.
 *  • Packages: it GROWS into the first package card ([data-morph="in"]) and later SHRINKS back out of the
 *    last one ([data-morph="out"]). During those legs a solid "skin" (the package card's colour) covers the
 *    face and the card scales non-uniformly to the package card's exact box; corner radii are compensated
 *    per axis so the corners never look stretched. At the end it cross-fades with the real card.
 * Desktop only (≥1024px). One scroll listener + one rAF; transforms/opacity only.
 */
const W = 260;
const H = Math.round(W / 0.78);
const R_CARD = W * 0.065; // travel card corner radius (px)
const R_PKG = 32; // package card corner radius (2rem)
const EDGES = [-1.5, -0.5, 0.5, 1.5];
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Kind = 'card' | 'in' | 'out';
type Pt = { x: number; y: number; w: number; h: number; rot: number };

function Face({ stop, featured }: { stop: number; featured: number }) {
  if (stop < 0 || stop > STOP_COUNT) return null;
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
  const skin = useRef<HTMLDivElement>(null);
  const faceA = useRef<HTMLDivElement>(null);
  const faceB = useRef<HTMLDivElement>(null);
  const [faces, setFaces] = useState<[number, number]>([0, 1]); // [side A, side B]
  const featured = useBus<number>('bz:featured', 0);

  useEffect(() => {
    const el = root.current;
    const c = card.current;
    const sk = skin.current;
    const hero = document.getElementById('top');
    if (!el || !c || !sk || !hero) return;

    const html = document.documentElement;
    const mq = window.matchMedia('(min-width: 1024px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Stops in document order: hero card, then every parking spot / morph card
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-travel], [data-morph]'));
    const kinds: Kind[] = ['card', ...els.map((e) => (e.dataset.morph as Kind) || 'card')];
    const faceOf = [0, ...els.map((e) => (e.dataset.morph ? -1 : Number(e.dataset.travel)))];
    const rots = [0, ...els.map((e) => Number(e.dataset.rot || 0))];
    const morphColor = els.map((e) => (e.dataset.morph ? getComputedStyle(e.querySelector('.ps-inner') || e).backgroundColor : ''));
    const N = kinds.length;
    const noPark = Array.from(document.querySelectorAll<HTMLElement>('[data-no-park]'));

    // A leg i→i+1 "morphs" (no flip, skin on) if either end is a package card
    const isMorphLeg = (i: number) => i + 1 < N && (kinds[i] !== 'card' || kinds[i + 1] !== 'card');
    // number of 180° flips done on arrival at each stop
    const flips: number[] = [0];
    for (let i = 1; i < N; i++) flips[i] = flips[i - 1] + (isMorphLeg(i - 1) ? 0 : 1);
    // next stop that actually shows a face
    const nextCard = (i: number) => {
      for (let j = i + 1; j < N; j++) if (kinds[j] === 'card') return j;
      return -1;
    };

    const inS = kinds.indexOf('in'); // stop index of the first package card (-1 if none)
    const outS = kinds.indexOf('out'); // stop index of the last package card
    const inEl = inS > 0 ? els[inS - 1] : null;
    const outEl = outS > 0 ? els[outS - 1] : null;
    // if the stop after the packages sits inside a pinned (sticky) stage, the card flies straight to where it
    // will rest once that stage is stuck, so it moves in one direction only (no dip-and-rise)
    const stickyOf = (n: HTMLElement) => {
      for (let p = n.parentElement; p; p = p.parentElement) if (getComputedStyle(p).position === 'sticky') return p;
      return null;
    };
    const nextPin = outS > 0 && outS < N - 1 ? stickyOf(els[outS]) : null;

    let raf = 0;
    let on = false;
    let lastFaces = '';
    let front = -1;
    let lastT = 0;
    let lastShut = '';
    let lastSrc = '';
    let srcEl: Element | null = null; // the hero card the travelling card took over from
    let sIn = 0; // smoothed progress of the "grow in" leg
    let sOut = 0; // smoothed progress of the "shrink out" leg

    const stickyTop = (m: HTMLElement) => parseFloat(getComputedStyle(m).top) || 0;
    const clearMorph = (m: HTMLElement | null) => {
      if (!m) return;
      m.style.clipPath = '';
      m.style.removeProperty('--reveal');
      m.style.removeProperty('--shut');
    };
    const hide = (m: HTMLElement | null) => {
      if (!m) return;
      m.style.clipPath = 'inset(50% 50% 50% 50%)';
      m.style.setProperty('--reveal', '0');
    };
    // clip the real package card to the seed box (u = 0) … its full box (u = 1)
    const clipTo = (m: HTMLElement, P: DOMRect, s: Pt, u: number, reveal: number) => {
      const it = (s.y - s.h / 2 - P.top) * (1 - u);
      const ib = (P.bottom - (s.y + s.h / 2)) * (1 - u);
      const il = ((P.width - s.w) / 2) * (1 - u);
      const rs = (R_CARD * s.w) / W;
      const r = rs + (R_PKG - rs) * u;
      m.style.clipPath = u >= 1 ? '' : `inset(${it.toFixed(1)}px ${il.toFixed(1)}px ${ib.toFixed(1)}px round ${r.toFixed(1)}px)`;
      if (reveal >= 1) m.style.removeProperty('--reveal');
      else m.style.setProperty('--reveal', reveal.toFixed(3));
    };

    const setOn = (v: boolean) => {
      if (v === on) return;
      on = v;
      html.classList.toggle('travel-on', v);
      if (!v) srcEl = null;
      if (!v) {
        clearMorph(inEl);
        clearMorph(outEl);
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (!mq.matches) return setOn(false);
      const vh = window.innerHeight;
      const vw = document.documentElement.clientWidth;
      if (hero.getBoundingClientRect().bottom - vh > 2) return setOn(false); // hero still owns the card

      // keep following the card it took over from (never switch to another hero card mid-flight)
      const src = (on && srcEl) || hero.querySelector('.work-slot[data-featured] .work-card');
      if (!src) return setOn(false);
      srcEl = src;

      const dt = lastT ? Math.min(64, now - lastT) : 16;
      lastT = now;

      const rects = [src.getBoundingClientRect(), ...els.map((a) => a.getBoundingClientRect())];
      // the hero wheel can still be easing: follow it every frame until it rests
      const sk0 = `${Math.round(rects[0].left)},${Math.round(rects[0].top + window.scrollY)},${Math.round(rects[0].width)}`;
      const srcMoving = sk0 !== lastSrc;
      lastSrc = sk0;
      const cx = rects.map((r) => r.left + r.width / 2);
      const cy = rects.map((r) => r.top + r.height / 2);
      const last = N - 1;
      const ARRIVE = vh * 0.75; // a stop "arrives" when its centre passes this line
      const LEAVE = vh * 0.25; // …and is left behind when its centre passes this one
      const FLY = vh * 0.4; // scroll distance of one flight

      // k = latest stop that has arrived
      let k = 0;
      for (let i = 0; i <= last; i++) if (cy[i] <= ARRIVE) k = i;

      const parkW = 150;
      const park: Pt = { x: vw - 36 - parkW / 2, y: vh - 36 - parkW / 0.78 / 2, w: parkW, h: parkW / 0.78, rot: -4 };
      const stop = (i: number, y = cy[i]): Pt => ({ x: cx[i], y, w: rects[i].width, h: rects[i].width / 0.78, rot: rots[i] });
      // the card's size when it hands over to / takes over from a package card: centred on it, upright
      const seedH = (P: DOMRect) => Math.min(P.height * 0.74, vh * 0.48);
      const seed = (P: DOMRect, at: 'top' | 'center'): Pt => {
        const h = seedH(P);
        return { x: P.left + P.width / 2, y: at === 'top' ? P.top + h / 2 : P.top + P.height / 2, w: h * 0.78, h, rot: 0 };
      };

      // the morph follows the scroll with a short ease, so wheel steps become one fluid motion
      const follow = (cur: number, target: number) => {
        const d = target - cur;
        if (reduce || Math.abs(d) < 0.0008 || Math.abs(d) > 0.95) return target;
        return cur + d * (1 - Math.exp(-dt / 110));
      };
      // GROW IN: first half = flight until the seed spot is fully on screen, second half = the card opens
      // until it reaches its sticky position
      let tIn = 0;
      if (inEl) {
        const P = rects[inS];
        const L = LEAVE - cy[inS - 1];
        const yA = vh - seedH(P) - 24; // card top at which the seed is fully visible
        if (L > 0) {
          if (P.top > yA) tIn = 0.5 * clamp01(L / (L + P.top - yA));
          else tIn = 0.5 + 0.5 * clamp01((yA - P.top) / Math.max(1, yA - stickyTop(inEl)));
        }
      }
      // SHRINK OUT: the last card closes while it is held in place (.ps-hold gives it sticky room),
      // then the tile flies on from that same spot once the stack scrolls away
      let tOut = 0;
      const outTop = outEl ? stickyTop(outEl) : 0;
      // centre y of the next stop once it has docked (its pinned stage stuck), else the usual arrival line
      const dockY = nextPin && outS < last ? Math.min(ARRIVE, stickyTop(nextPin) + (cy[outS + 1] - nextPin.getBoundingClientRect().top)) : ARRIVE;
      if (outEl && outS < last) {
        const P = rects[outS];
        const hold = outEl.parentElement?.querySelector<HTMLElement>('.ps-hold');
        const room = hold ? hold.getBoundingClientRect().bottom - P.bottom : 0; // sticky room left
        const R0 = hold ? hold.offsetHeight + (parseFloat(getComputedStyle(outEl.parentElement!).rowGap) || 0) : 0;
        const released = P.top < outTop - 0.5;
        if (!released && R0 > 1) {
          const c = clamp01(1 - room / R0); // 0 = just stuck … 1 = about to scroll away
          tOut = 0.42 * clamp01((c - 0.25) / 0.75); // short dwell first, so the card can be read
        } else if (released) {
          const L = outTop - P.top;
          const toGo = Math.max(0, cy[outS + 1] - dockY);
          tOut = 0.42 + 0.58 * (toGo <= 0 ? 1 : clamp01(L / (L + toGo)));
        }
      }
      sIn = follow(sIn, tIn);
      sOut = follow(sOut, tOut);
      const settling = sIn !== tIn || sOut !== tOut;

      let kk = k; // stop whose flip state / face is used
      let from = stop(k);
      let to = from;
      let e = 0; // movement progress
      let flip = 0; // flip progress (normal legs only)
      let parked = false;
      let skinO = 0;
      let cardO = 1;
      let color = '';
      let frontFace = -2; // -2 = derive from kk
      let morphing = false;
      let bend = false; // slide into the side rail early, so the next section's text scrolls past beside it

      if (inEl && sIn > 0 && sIn < 1) {
        // ---- GROW IN: fly + turn into the package colour, then the real card opens out of it ----
        morphing = true;
        kk = inS - 1;
        const P = rects[inS];
        const S = seed(P, 'top');
        const A = 0.5;
        color = morphColor[inS - 1];
        if (sIn < A) {
          e = smooth(sIn / A);
          from = stop(kk, LEAVE);
          to = S;
          skinO = smooth(clamp01((e - 0.3) / 0.6));
          hide(inEl);
        } else {
          const u = easeIO(clamp01((sIn - A) / (1 - A)));
          from = to = S;
          e = 1;
          skinO = 1;
          cardO = 0;
          clipTo(inEl, P, S, u, smooth(clamp01((u - 0.55) / 0.45)));
          if (u > 0.5) inEl.setAttribute('data-on', '');
        }
        frontFace = faceOf[kk];
        if (outEl && outEl !== inEl) clearMorph(outEl);
      } else if (outEl && sOut > 0 && sOut < 1) {
        // ---- SHRINK OUT: the real card closes into a card-sized tile, which flies off as the Growth Pass ----
        morphing = true;
        kk = outS;
        const P = rects[outS];
        const S = seed(P, 'center');
        const held = seed(new DOMRect(P.left, outTop, P.width, P.height), 'center'); // where it closed
        const B = 0.42;
        color = morphColor[outS - 1];
        if (sOut < B) {
          const u = easeIO(sOut / B);
          clipTo(outEl, P, S, 1 - u, 1 - smooth(clamp01(u / 0.4)));
          outEl.style.setProperty('--shut', u.toFixed(3)); // lets the card underneath light up again
          from = to = S;
          e = 1;
          skinO = 1;
          cardO = 0;
        } else {
          e = smooth((sOut - B) / (1 - B));
          from = held;
          // fly straight to the spot it will rest in; it lands exactly as the next stage pins
          to = stop(outS + 1, nextPin ? dockY : Math.min(ARRIVE, cy[outS + 1]));
          bend = true;
          skinO = 1 - smooth(clamp01(e / 0.5));
          hide(outEl);
          outEl.style.setProperty('--shut', '1');
        }
        const nc = nextCard(outS);
        frontFace = nc >= 0 ? faceOf[nc] : -1;
        if (inEl && inEl !== outEl) clearMorph(inEl);
      } else if (inEl && sIn >= 1 && sOut <= 0) {
        // ---- inside the stack: the real package cards are on screen ----
        clearMorph(inEl);
        clearMorph(outEl);
        inEl.setAttribute('data-on', '');
        cardO = 0;
        const nc = nextCard(k);
        frontFace = nc >= 0 ? faceOf[nc] : -1;
      } else {
        // ---- normal flights between parking spots ----
        if (inEl && sIn <= 0) hide(inEl);
        if (outEl && sOut >= 1) {
          hide(outEl);
          outEl.style.setProperty('--shut', '1');
        } else if (outEl) outEl.style.removeProperty('--shut');
        const leftBy = LEAVE - cy[k];
        if (leftBy > 0 && k < last && !isMorphLeg(k)) {
          const toGo = cy[k + 1] - ARRIVE;
          const gap = leftBy + toGo;
          if (gap < FLY * 3) {
            from = stop(k, LEAVE);
            to = stop(k + 1, ARRIVE);
            e = flip = smooth(clamp01(leftBy / gap));
          } else if (leftBy < FLY) {
            from = stop(k, LEAVE);
            to = park;
            e = smooth(leftBy / FLY);
          } else if (toGo < FLY) {
            from = park;
            to = stop(k + 1, ARRIVE);
            e = flip = smooth(1 - toGo / FLY);
          } else {
            from = to = park;
            parked = true;
          }
        }
      }

      // ---- transform (always uniform scale: the card never stretches) ----
      const air = Math.sin(e * Math.PI) * (morphing ? 0.5 : 1);
      const lerp = (p: number, q: number) => p + (q - p) * e;
      const s = (lerp(from.w, to.w) / W) * (1 + air * 0.06);
      const ex = bend ? 1 - Math.pow(1 - e, 3) : e;
      const ey = e;
      const x = from.x + (to.x - from.x) * ex - W / 2;
      const y = from.y + (to.y - from.y) * ey - H / 2 - air * 30;
      const rot = lerp(from.rot, to.rot) + air * 6;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${s.toFixed(4)})`;
      el.style.opacity = cardO < 1 ? cardO.toFixed(3) : '';
      el.style.visibility = cardO <= 0 ? 'hidden' : '';
      el.style.setProperty('--air', air.toFixed(3));
      el.style.setProperty('--morph', skinO.toFixed(3));
      if (color && sk.style.backgroundColor !== color) sk.style.backgroundColor = color;

      // ---- faces: which side shows what ----
      const turns = flips[kk] + (reduce ? Math.round(flip) : flip);
      c.style.setProperty('--flip', `${turns * 180}deg`);
      const frontSide = flips[kk] % 2; // 0 = side A
      const ff = frontFace !== -2 ? frontFace : kinds[kk] === 'card' ? faceOf[kk] : -1;
      const backFace = !morphing && kk + 1 <= last && kinds[kk + 1] === 'card' && kinds[kk] === 'card' ? faceOf[kk + 1] : -1;
      const next: [number, number] = frontSide === 0 ? [ff, backFace] : [backFace, ff];
      const key = next.join();
      if (key !== lastFaces) {
        lastFaces = key;
        setFaces(next);
      }

      const docked = !morphing && cardO > 0.99 && (parked || e < 0.02 || (e > 0.98 && flip === 0));
      el.toggleAttribute('data-parked', parked);
      // sections that fill the corner (e.g. the pinned "How we work" stage) ask the parked card to step aside
      const nearPark = parked || from === park || to === park;
      el.toggleAttribute('data-hide-park', nearPark && noPark.some((n) => { const r = n.getBoundingClientRect(); return r.top < vh * 0.6 && r.bottom > vh * 0.6; }));
      el.toggleAttribute('data-docked', docked);
      // Only the face turned towards the user is focusable / clickable
      const f = (flips[kk] + (flip >= 0.5 ? 1 : 0)) % 2;
      if (f !== front && faceA.current && faceB.current) {
        front = f;
        faceA.current.inert = f !== 0;
        faceB.current.inert = f !== 1;
      }
      setOn(true);
      // tell the packages stack when the closing card changed, so its depth effect stays in sync
      const shutNow = outEl ? outEl.style.getPropertyValue('--shut') : '';
      if (shutNow !== lastShut) {
        lastShut = shutNow;
        window.dispatchEvent(new Event('bz:stack'));
      }
      if (settling || srcMoving) schedule();
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    // Mouse tilt + glare (only while docked)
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
      clearMorph(inEl);
      clearMorph(outEl);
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
            <Face stop={faces[0]} featured={featured} />
            <span className="tglare" aria-hidden />
          </div>
          <div ref={faceB} className="tface is-back">
            <Face stop={faces[1]} featured={featured} />
            <span className="tglare" aria-hidden />
          </div>
        </div>
        {/* solid package-card colour that covers the face while growing into / out of the stack */}
        <div ref={skin} className="tskin" aria-hidden />
      </div>
    </div>
  );
}
