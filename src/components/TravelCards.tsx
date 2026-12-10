import type { CSSProperties, ReactNode } from 'react';
import { ArrowUpRight, Phone, MessageCircle } from 'lucide-react';
import { SITE, PROCESS, STATS, OFFERS, WA_AUDIT, inr, waLink } from '@/data/site';
import { useBus } from '@/lib/bus';

/* ------------------------------------------------------------------
   "Growth Pass" — the travelling card's face for each section.
   Every face is useful in its section (CTA, service picker, live step
   tracker, proof, contact). Rendered twice: inside each parking spot
   (static fallback / no-JS) and inside the flying 3D card (Travel.tsx).
------------------------------------------------------------------- */

export const STOP_COUNT = 6;
const pad = (n: number) => String(n).padStart(2, '0');

const SERVICE_CHIPS = [
  ['SEO', 'SEO & Local SEO'],
  ['Google Ads', 'Google & Meta Ads'],
  ['Meta Ads', 'Google & Meta Ads'],
  ['Social Media', 'Social Media Marketing'],
  ['Website', 'Website Design & Development'],
  ['Branding', 'Branding & Packaging'],
] as const;

function Pass({
  stop,
  theme,
  kicker,
  title,
  children,
  foot,
}: {
  stop: number;
  theme: string;
  kicker: string;
  title: string;
  children: ReactNode;
  foot: ReactNode;
}) {
  return (
    <div className={`pass pass-${theme}`}>
      <div className="pass-head">
        <span className="pass-logo">B</span>
        <span className="pass-brand">
          Growth Pass<small>Bizneeti Services</small>
        </span>
        <span className="pass-no">
          {pad(stop)}/{pad(STOP_COUNT)}
        </span>
      </div>
      <div className="pass-body">
        <p className="pass-kicker">{kicker}</p>
        <p className="pass-title">{title}</p>
        <div className="pass-content">{children}</div>
      </div>
      <div className="pass-foot">{foot}</div>
    </div>
  );
}

const AuditBtn = ({ label = 'Get my free audit' }: { label?: string }) => (
  <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="pass-btn">
    {label} <ArrowUpRight aria-hidden />
  </a>
);

function ProcessFace() {
  const step = useBus<number>('bz:step', 0);
  const p = PROCESS[step] ?? PROCESS[0];
  return (
    <Pass stop={3} theme="white" kicker="Your roadmap · live" title="Where we are right now" foot={<AuditBtn label="Start with step 01" />}>
      <div className="p-step">
        <span key={step} className="p-step-no swap-in">{pad(step + 1)}</span>
        <span className="p-step-txt">
          <b>{p.title}</b>
          {p.kicker}
        </span>
      </div>
      <div className="p-track">
        <span style={{ transform: `scaleX(${(step + 1) / PROCESS.length})` }} />
      </div>
      <div className="p-dots">
        {PROCESS.map((s, i) => (
          <span key={s.title} className={i <= step ? 'on' : ''}>
            {s.title}
          </span>
        ))}
      </div>
    </Pass>
  );
}

/** The face for stop 1…6. */
export function StopFace({ stop }: { stop: number }) {
  switch (stop) {
    case 1:
      return (
        <Pass stop={1} theme="ink" kicker="Quick pick" title="Which plan fits you?" foot={<p className="pass-note">Tap one to chat on WhatsApp</p>}>
          <div className="p-plans">
            {OFFERS.map((o) => (
              <a
                key={o.key}
                href={waLink(`Hi Bizneeti! I’m interested in ${o.name} (starting at ${inr(o.price)}).`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{o.short}</span>
                <b>{inr(o.price)}</b>
              </a>
            ))}
          </div>
        </Pass>
      );
    case 2:
      return (
        <Pass stop={2} theme="orange" kicker="Pick a service" title="What does your brand need?" foot={<p className="pass-note">Tap one — we&rsquo;ll pre-fill your request</p>}>
          <div className="p-chips">
            {SERVICE_CHIPS.map(([label, service]) => (
              <a key={label} href={waLink(`Hi Bizneeti! I'd like a quote for ${service}.`)} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </div>
        </Pass>
      );
    case 3:
      return <ProcessFace />;
    case 4:
      return (
        <Pass stop={4} theme="cream" kicker="Proof" title="Real numbers, real brands." foot={<AuditBtn label="Be our next success story" />}>
          <div className="p-stats">
            {STATS.slice(0, 3).map((s) => (
              <span key={s.label}>
                <b>
                  {s.value}
                  <em>{s.suffix}</em>
                </b>
                {s.label}
              </span>
            ))}
          </div>
        </Pass>
      );
    case 5:
      return (
        <Pass stop={5} theme="peach" kicker="Talk to a human" title="Our Patna team is one tap away." foot={<p className="pass-note">We reply within 24 hours</p>}>
          <div className="p-actions">
            <a href={`tel:${SITE.phones[0].tel}`}>
              <Phone aria-hidden /> Call {SITE.phones[0].display}
            </a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden /> Chat on WhatsApp
            </a>
          </div>
        </Pass>
      );
    default:
      return (
        <Pass stop={6} theme="rust" kicker="Still curious?" title="Ask us anything — no sales pitch." foot={<AuditBtn label="Book a free audit" />}>
          <div className="p-actions">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden /> Ask on WhatsApp
            </a>
            <a href={`tel:${SITE.phones[1].tel}`}>
              <Phone aria-hidden /> {SITE.phones[1].display}
            </a>
          </div>
        </Pass>
      );
  }
}

/** Parking spot for the travelling card (desktop only). */
function Anchor({ stop, rot = 0, size = 270, className = '' }: { stop: number; rot?: number; size?: number; className?: string }) {
  return (
    <div
      data-travel={stop}
      data-rot={rot}
      className={`travel-anchor hidden lg:block ${className}`}
      style={{ '--card-w': `${size}px`, '--card-h': `${Math.round(size / 0.78)}px`, '--r': `${rot}deg` } as CSSProperties}
    >
      <StopFace stop={stop} />
    </div>
  );
}

export const OffersStop = () => <Anchor stop={1} rot={-4} size={215} />;
export const ServicesStop = () => <Anchor stop={2} rot={5} size={270} />;
export const ProcessStop = () => <Anchor stop={3} rot={-4} size={260} className="mt-10" />;
export const StatsStop = () => <Anchor stop={4} rot={6} size={270} />;
export const AboutStop = () => <Anchor stop={5} rot={-4} size={300} />;
export const FaqStop = () => <Anchor stop={6} rot={4} size={250} className="mt-10" />;
