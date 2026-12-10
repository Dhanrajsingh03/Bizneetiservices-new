import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS, WA_AUDIT } from '@/data/site';
import { ProcessStop } from './TravelCards';
import { emit } from '@/lib/bus';

const N = PROCESS.length;
const pad = (n: number) => String(n).padStart(2, '0');
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const sm = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

const O = '#f95d15';
const PEACH = 'rgba(249, 93, 21, 0.26)';
const CREAM = 'rgba(249, 93, 21, 0.1)';
const PANEL = '#1d1c1a';
const EDGE = '#3a3733';
const SKEL = '#34312d';

/*
 * One continuous pen line, in world units (each station is 1000 wide, the band is 600 tall).
 * Segment i = the connector from the previous station + the outline of station i.
 */
const SEGS = [
  // 01 Audit: up the handle, round the lens, a scanning sweep, and out
  'M-220 300 C 150 300, 400 525, 620 525 C 705 525, 735 490, 690 450 L 585 345 A120 120 0 0 1 415 175 A120 120 0 0 1 585 345 A120 120 0 1 1 585 175 C 650 240, 820 300, 1000 300',
  // 02 Strategy: a folded map, the route across it to the pin, and on
  'M1000 300 C 1150 300, 1230 400, 1330 380 L 1330 180 L 1440 220 L 1560 180 L 1670 220 L 1670 420 L 1560 380 L 1440 420 L 1330 380 C 1390 350, 1400 300, 1460 320 S 1560 300, 1600 272 C 1700 300, 1850 300, 2000 300',
  // 03 Launch: the line becomes the exhaust trail, draws the rocket, then flies off its nose
  'M2000 300 C 2150 300, 2250 520, 2400 500 C 2470 490, 2500 470, 2500 430 L 2455 430 L 2455 250 C 2455 205, 2478 168, 2500 150 C 2500 90, 2700 40, 2800 120 C 2880 190, 2900 300, 3000 300',
  // 04 Scale: the growth line climbing to the arrow tip
  'M3000 300 C 3120 300, 3200 430, 3290 420 L 3390 350 L 3470 380 L 3570 270 L 3650 300 L 3790 150',
];
// Orange strokes that complete each outline once the pen has passed
const DETAILS = [
  'M432 214 A85 85 0 0 1 470 184',
  'M1352 352 l12 12 M1364 352 l-12 12',
  'M2500 150 C2522 168 2545 205 2545 250 L2545 430 L2500 430 M2522 275 A22 22 0 1 1 2478 275 A22 22 0 1 1 2522 275',
  'M3738 150 L3790 150 L3790 202',
];
const CENTERS = [500, 1500, 2500, 3545];
const LABEL_Y = 585;

const star = (x: number, y: number, r: number) =>
  `M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28} Z`;

/* Soft colour that fades in under each outline */
const FILLS: ReactNode[] = [
  <>
    {/* the website being audited, under the lens */}
    <rect x={240} y={100} width={290} height={220} rx={20} fill={PANEL} stroke={EDGE} strokeWidth={3} />
    <path d="M240 140 H530" stroke={EDGE} strokeWidth={3} />
    <circle cx={262} cy={120} r={6} fill={O} />
    <circle cx={282} cy={120} r={6} fill="#ffc6a3" />
    <circle cx={302} cy={120} r={6} fill={EDGE} />
    <rect x={266} y={166} width={130} height={14} rx={7} fill={SKEL} />
    <rect x={266} y={192} width={180} height={10} rx={5} fill="#2a2825" />
    <rect x={266} y={212} width={150} height={10} rx={5} fill="#2a2825" />
    <rect x={266} y={250} width={84} height={30} rx={15} fill={PEACH} />
    <circle cx={500} cy={260} r={117} fill="#24170f" />
  </>,
  <>
    <path d="M1330 180 L1440 220 L1440 420 L1330 380 Z" fill={CREAM} />
    <path d="M1440 220 L1560 180 L1560 380 L1440 420 Z" fill={PEACH} />
    <path d="M1560 180 L1670 220 L1670 420 L1560 380 Z" fill={CREAM} />
    <path d="M1440 220 V420 M1560 180 V380" stroke="rgba(249, 93, 21, 0.45)" strokeWidth={3} />
  </>,
  <>
    <path d="M2470 440 Q2500 535 2530 440 Z" fill="#ffc6a3" />
    <path d="M2484 440 Q2500 496 2516 440 Z" fill={O} />
    <path d="M2455 430 L2455 250 C2455 205 2478 168 2500 150 C2522 168 2545 205 2545 250 L2545 430 Z" fill="#fff" />
    <circle cx={2500} cy={275} r={21} fill={PEACH} />
    <path d="M2455 345 L2416 402 L2416 440 L2455 430 Z M2545 345 L2584 402 L2584 440 L2545 430 Z" fill={O} />
  </>,
  <>
    <path d="M3290 420 L3390 350 L3470 380 L3570 270 L3650 300 L3790 150 L3790 460 L3290 460 Z" fill="url(#pm-area)" />
    {[
      [3320, 425],
      [3420, 380],
      [3520, 330],
      [3620, 310],
      [3720, 235],
    ].map(([x, y]) => (
      <rect key={x} x={x - 14} y={y} width={28} height={460 - y} rx={6} fill={PEACH} />
    ))}
    <path d="M3262 118 V460 H3830" stroke="rgba(255, 255, 255, 0.18)" strokeWidth={3} />
  </>,
];
/* Accents that pop in on top once the station is drawn */
const TOPS: ReactNode[] = [
  <>
    <path d="M606 366 L684 444" stroke={O} strokeWidth={22} strokeLinecap="round" />
    <rect x={442} y={282} width={22} height={30} rx={5} fill="#ffc6a3" />
    <rect x={476} y={250} width={22} height={62} rx={5} fill={O} />
    <rect x={510} y={268} width={22} height={44} rx={5} fill="#ffc6a3" />
    <path d={star(640, 132, 18)} fill={O} />
    <path d={star(360, 410, 10)} fill="#ffc6a3" />
  </>,
  <>
    <path d="M1600 270 C1590 256 1582 246 1582 233 A18 18 0 1 1 1618 233 C1618 246 1610 256 1600 270 Z" fill={O} />
    <circle cx={1600} cy={233} r={7} fill="#fff" />
    <path d={star(1700, 150, 12)} fill="#ffc6a3" />
  </>,
  <>
    <path d={star(2380, 180, 14)} fill={O} />
    <path d={star(2640, 330, 10)} fill="#ffc6a3" />
    <circle cx={2620} cy={210} r={6} fill="#ffc6a3" />
    <circle cx={2360} cy={380} r={5} fill={O} />
  </>,
  <>
    <circle cx={3790} cy={150} r={34} fill={O} fillOpacity={0.14} />
    <path d={star(3842, 96, 16)} fill={O} />
    <path d={star(3730, 92, 9)} fill="#ffc6a3" />
  </>,
];

/**
 * "How we work" — Line-drawing journey (light theme).
 * A compact stage pins while you scroll. The Growth Pass card docks on its left and shows the live step;
 * a single orange pen line starts at the card's edge and draws the process — magnifier over a website (Audit),
 * folded map with a route (Strategy), rocket (Launch), growth chart (Scale) — each filling with colour once drawn.
 * Plain SVG + one rAF that only runs while something is still moving.
 */
export default function Process() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const world = useRef<SVGGElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const pen = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = track.current;
    const sv = svg.current;
    const wd = world.current;
    const bd = band.current;
    const gd = grid.current;
    const pn = pen.current;
    if (!el || !sv || !wd || !bd || !gd || !pn) return;
    const pin = el.firstElementChild as HTMLElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lines = Array.from(wd.querySelectorAll<SVGPathElement>('.pm-line'));
    const glows = Array.from(wd.querySelectorAll<SVGPathElement>('.pm-glow'));
    const dets = Array.from(wd.querySelectorAll<SVGPathElement>('.pm-detail'));
    const fills = Array.from(wd.querySelectorAll<SVGGElement>('.pm-fill'));
    const tops = Array.from(wd.querySelectorAll<SVGGElement>('.pm-top'));
    const meter = pin.querySelector<HTMLElement>('.pm-meter');
    // only touch the DOM when a value really changed (most stations are idle on any given frame)
    const memo = new Map<object, string>();
    const put = (key: object, v: string, write: () => void) => {
      if (memo.get(key) === v) return;
      memo.set(key, v);
      write();
    };
    const ghost = wd.querySelector<SVGPathElement>('.pm-ghost');
    const halo = pn.querySelector<SVGCircleElement>('.pm-halo');
    const dot = pn.querySelector<SVGCircleElement>('.pm-dot');
    const len = lines.map((p) => p.getTotalLength());
    const dlen = dets.map((p) => p.getTotalLength());

    let s = 1; // world → screen scale
    let focusX = 0;
    let bandY = 0;
    let x = 0; // target scroll position in steps (0…N)
    let xs = -1; // smoothed
    let ox = 0; // pointer parallax (smoothed / target)
    let oy = 0;
    let tox = 0;
    let toy = 0;
    let visible = false;
    let raf = 0;
    let lastT = 0;
    let lastKey = '';
    let pinTop = 0; // the pin's sticky top (cached: no style reads while scrolling)

    const layout = () => {
      const P = pin.getBoundingClientRect();
      const B = bd.getBoundingClientRect();
      const W = P.width;
      const card = bd.querySelector<HTMLElement>('[data-travel]');
      const edge = card && card.offsetWidth ? card.getBoundingClientRect().right - P.left : 0;
      const cr = edge ? edge + 24 : 0;
      const wide = W >= 1024;
      s = Math.min((B.height / 600) * 0.95, wide ? (W - cr) / 1250 : W / 720);
      focusX = W / 2; // shapes always sit in the middle of the screen
      bandY = B.top - P.top + B.height / 2;
      // the line is hidden behind the card and appears right at its edge
      pinTop = parseFloat(getComputedStyle(pin).top) || 0;
      // the edge fades (a cheap overlay, not a mask) start right at the card's edge
      pin.style.setProperty('--m0', `${Math.max(0, edge - 10)}px`);
      pin.style.setProperty('--m1', `${edge ? edge + 50 : 24}px`);
      sv.style.setProperty('--sw', (3.2 / s).toFixed(2));
      sv.style.setProperty('--fs', (11 / s).toFixed(2) + 'px');
      if (ghost) ghost.setAttribute('stroke-dasharray', `${(2 / s).toFixed(2)} ${(8 / s).toFixed(2)}`);
      halo?.setAttribute('r', (13 / s).toFixed(2));
      dot?.setAttribute('r', (5 / s).toFixed(2));
      dot?.setAttribute('stroke-width', (2.5 / s).toFixed(2));
      lastKey = '';
    };

    const readScroll = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - pin.offsetHeight;
      const p = span > 0 ? clamp01((pinTop - r.top) / span) : 0;
      x = p * N;
      // drive the meter directly (a custom property on the pin would restyle the whole SVG every scroll)
      if (meter) meter.style.transform = `scaleX(${p.toFixed(4)})`;
      setActive(Math.min(N - 1, Math.floor(x + 0.25)));
    };

    const draw = (now: number) => {
      raf = 0;
      const dt = lastT ? Math.min(64, now - lastT) : 16;
      lastT = now;
      const k = reduce ? 1 : 1 - Math.exp(-dt / 140);
      xs = xs < 0 || reduce ? x : xs + (x - xs) * k;
      if (Math.abs(x - xs) < 0.0005) xs = x;
      ox += (tox - ox) * (reduce ? 1 : 1 - Math.exp(-dt / 220));
      oy += (toy - oy) * (reduce ? 1 : 1 - Math.exp(-dt / 220));
      if (Math.abs(tox - ox) < 0.05) ox = tox;
      if (Math.abs(toy - oy) < 0.05) oy = toy;

      // segment i draws while xs ∈ [i − 0.25, i + 0.45]; its colour and accents follow just after
      let penAt: DOMPoint | null = null;
      for (let i = 0; i < N; i++) {
        const f = sm((xs - (i - 0.25)) / 0.7);
        const L = len[i];
        const dash = `${(L * f).toFixed(1)} ${(L + 10).toFixed(0)}`;
        put(lines[i], dash, () => {
          lines[i].setAttribute('stroke-dasharray', dash);
          glows[i].setAttribute('stroke-dasharray', dash);
        });
        const d = sm((xs - i - 0.05) / 0.4);
        const dd = `${(dlen[i] * d).toFixed(1)} ${(dlen[i] + 10).toFixed(0)}`;
        put(dets[i], dd, () => dets[i].setAttribute('stroke-dasharray', dd));
        const fo = sm((xs - i - 0.1) / 0.35);
        const fv = fo.toFixed(3);
        put(fills[i], fv, () => (fills[i].style.opacity = fv));
        const to = sm((xs - i - 0.25) / 0.3);
        const tv = to.toFixed(3);
        put(tops[i], tv, () => {
          tops[i].style.opacity = tv;
          tops[i].style.transform = `scale(${(0.6 + 0.4 * to).toFixed(3)})`;
        });
        if (f > 0) penAt = lines[i].getPointAtLength(L * f);
      }

      // camera: rests on a station, glides to the next while the connector is drawn
      const u = xs - 0.75;
      const i0 = Math.floor(u);
      const ci = Math.min(N - 1, Math.max(0, i0 + sm((u - i0) / 0.35)));
      const a = Math.floor(ci);
      const b = Math.min(N - 1, a + 1);
      const camX = CENTERS[a] + (CENTERS[b] - CENTERS[a]) * (ci - a);
      const tx = focusX - camX * s + ox;
      const ty = bandY - 300 * s + oy;
      wd.setAttribute('transform', `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(4)})`);
      if (penAt) pn.setAttribute('transform', `translate(${penAt.x.toFixed(1)} ${penAt.y.toFixed(1)})`);
      // the dotted floor drifts with the camera, so the trip feels like travel
      gd.style.transform = `translate3d(${(-((camX * s * 0.35) % 28) + ox * 0.4).toFixed(2)}px, ${(oy * 0.4).toFixed(2)}px, 0)`;

      const key = `${xs.toFixed(4)}|${ox.toFixed(2)}|${oy.toFixed(2)}`;
      const moving = key !== lastKey;
      lastKey = key;
      if (visible && !document.hidden && moving) raf = requestAnimationFrame(draw);
    };
    const kick = () => {
      if (!raf) {
        lastT = 0;
        raf = requestAnimationFrame(draw);
      }
    };

    const onScroll = () => {
      readScroll();
      kick();
    };
    const onResize = () => {
      layout();
      readScroll();
      kick();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        layout();
        kick();
      }
    });
    io.observe(pin);

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || reduce) return;
      const r = pin.getBoundingClientRect();
      tox = ((e.clientX - r.left) / r.width - 0.5) * -22;
      toy = ((e.clientY - r.top) / r.height - 0.5) * -14;
      kick();
    };
    const leave = () => {
      tox = toy = 0;
      kick();
    };
    const onVis = () => !document.hidden && kick();

    layout();
    readScroll();
    kick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    pin.addEventListener('pointermove', move, { passive: true });
    pin.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      pin.removeEventListener('pointermove', move);
      pin.removeEventListener('pointerleave', leave);
    };
  }, []);

  // the Growth Pass docked in the stage shows the live step
  useEffect(() => emit('bz:step', active), [active]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const pin = el.firstElementChild as HTMLElement;
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    const span = el.offsetHeight - pin.offsetHeight;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - top + ((i + 0.5) / N) * span, behavior });
  };

  return (
    <section id="process" aria-labelledby="process-title" className="pm-sec">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="pm-intro" data-reveal="up">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-500">How we work</p>
            <h2 id="process-title" className="font-display mt-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              From first audit to <span className="text-primary-500">full-scale growth.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-white/60">
            Four clear stages. No guesswork, no black boxes — just a funnel that gets sharper every week.
          </p>
        </div>
      </div>

      <div ref={track} className="pm">
        <div className="pm-pin">
          <div ref={grid} className="pm-grid" aria-hidden />
          <svg ref={svg} className="pm-svg" aria-hidden>
            <defs>
              <linearGradient id="pm-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={O} stopOpacity="0.28" />
                <stop offset="1" stopColor={O} stopOpacity="0" />
              </linearGradient>
            </defs>
            <g ref={world}>
              <path className="pm-ghost" d={SEGS.join(' ')} />
              {SEGS.map((d, i) => (
                <g key={d} className={`pm-stn${i === active ? ' is-on' : i < active ? ' is-done' : ''}`}>
                  <rect className="pm-hit" x={CENTERS[i] - 330} y={80} width={660} height={480} onClick={() => go(i)} />
                  <g className="pm-fill">{FILLS[i]}</g>
                  <path className="pm-detail" d={DETAILS[i]} />
                  <path className="pm-glow" d={d} />
                  <path className="pm-line" d={d} />
                  <g className="pm-top">{TOPS[i]}</g>
                  <text className="pm-label" x={CENTERS[i]} y={LABEL_Y} textAnchor="middle">
                    {pad(i + 1)} · {PROCESS[i].title.toUpperCase()}
                  </text>
                </g>
              ))}
              <g ref={pen} className="pm-pen">
                <circle className="pm-halo" r={13} />
                <circle className="pm-dot" r={5} />
              </g>
            </g>
          </svg>

          <div className="pm-ui mx-auto max-w-7xl px-5 sm:px-8">
            <ol className="pm-texts">
              {PROCESS.map((p, i) => (
                <li key={p.title} className={i === active ? 'is-on' : ''} aria-current={i === active ? 'step' : undefined}>
                  <div>
                    <p className="pm-kick">
                      Step {pad(i + 1)} · {p.kicker}
                    </p>
                    <h3 className="pm-title">{p.title}</h3>
                  </div>
                  <p className="pm-desc">{p.desc}</p>
                </li>
              ))}
            </ol>

            {/* the travelling Growth Pass docks here for the whole journey (desktop) */}
            <div ref={band} className="pm-band">
              <ProcessStop />
            </div>

            <div className="pm-foot">
              <div className="pm-steps" role="group" aria-label="Jump to a step">
                {PROCESS.map((p, i) => (
                  <button key={p.title} type="button" onClick={() => go(i)} className={i === active ? 'is-on' : ''}>
                    <span>{pad(i + 1)}</span>
                    {p.title}
                  </button>
                ))}
                <i className="pm-meter" aria-hidden />
              </div>
              <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="pm-cta">
                Start with a free audit <ArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
