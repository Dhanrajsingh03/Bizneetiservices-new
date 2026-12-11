import type { CSSProperties } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  MapPin,
  MousePointer2,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { WHY, INDUSTRIES, waLink } from '@/data/site';
import { AboutStop } from './TravelCards';

function GrowthDashboard() {
  return (
    <div
      data-reveal="left"
      className="relative mx-auto w-full max-w-[510px]"
      aria-label="Bizneeti campaign performance dashboard"
    >
      <div className="absolute -inset-8 -z-10 rounded-full bg-primary-100/70 blur-3xl" />
      <div className="absolute -right-5 top-16 h-24 w-24 rounded-full border border-dashed border-primary-400/60" />

      <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-ink-950 p-3 shadow-[0_35px_80px_-30px_rgba(13,13,13,0.55)]">
        <div className="rounded-[1.45rem] bg-[#171717] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-lg font-black text-white">B</span>
              <div>
                <p className="text-sm font-bold text-white">Campaign center</p>
                <p className="mt-0.5 text-[11px] text-white/45">Bizneeti Services</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-bold text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Live
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
              <div className="flex items-center justify-between text-white/45">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Qualified leads</span>
                <Users className="h-4 w-4 text-primary-400" />
              </div>
              <p className="mt-3 text-3xl font-black tracking-tight text-white">2,480</p>
              <p className="mt-2 flex items-center gap-1 text-xs font-bold text-emerald-300">
                <TrendingUp className="h-3.5 w-3.5" /> 38.4%
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
              <div className="flex items-center justify-between text-white/45">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Cost / lead</span>
                <MousePointer2 className="h-4 w-4 text-primary-400" />
              </div>
              <p className="mt-3 text-3xl font-black tracking-tight text-white">₹184</p>
              <p className="mt-2 flex items-center gap-1 text-xs font-bold text-emerald-300">
                <TrendingUp className="h-3.5 w-3.5" /> 22.1%
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">Revenue generated</p>
                <p className="mt-1 text-xl font-black text-white">₹18.6L</p>
              </div>
              <span className="rounded-lg bg-primary-500/15 px-2.5 py-1.5 text-xs font-bold text-primary-300">+31.8%</span>
            </div>
            <svg className="mt-4 h-32 w-full overflow-visible" viewBox="0 0 420 128" role="img" aria-label="Campaign growth chart">
              <defs>
                <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f95d15" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#f95d15" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[26, 58, 90, 122].map((y) => (
                <line key={y} x1="0" x2="420" y1={y} y2={y} stroke="rgba(255,255,255,.06)" />
              ))}
              <path d="M0 108 C38 104 48 86 82 89 C122 92 132 70 168 74 C204 78 218 48 252 58 C290 68 306 38 338 42 C372 46 390 22 420 18 L420 128 L0 128 Z" fill="url(#growthArea)" />
              <path d="M0 108 C38 104 48 86 82 89 C122 92 132 70 168 74 C204 78 218 48 252 58 C290 68 306 38 338 42 C372 46 390 22 420 18" fill="none" stroke="#f95d15" strokeWidth="4" strokeLinecap="round" />
              <circle cx="420" cy="18" r="7" fill="#f95d15" stroke="#171717" strokeWidth="5" />
            </svg>
          </div>

          <div className="mt-3 grid grid-cols-[1.25fr_1fr] gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500 text-white">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-white/45">Top market</p>
                <p className="mt-0.5 text-sm font-bold text-white">Patna, Bihar</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-primary-300">
                <Zap className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-white/45">Active tests</p>
                <p className="mt-0.5 text-sm font-bold text-white">12 ads</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="float pop-on-reveal absolute -bottom-7 -left-3 z-10 sm:-left-8" style={{ '--d': '900ms' } as CSSProperties}>
        <div className="flex items-center gap-3 rounded-2xl border border-ink-950/10 bg-white px-4 py-3 shadow-[0_18px_45px_-18px_rgba(13,13,13,.45)]">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
            <BarChart3 className="h-5 w-5 text-primary-600" />
          </span>
          <div>
            <p className="text-sm font-extrabold text-ink-950">ROAS improved</p>
            <p className="mt-0.5 text-xs font-medium text-ink-500">Campaign is scaling</p>
          </div>
        </div>
      </div>

      <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-primary-500/20 bg-primary-50 px-3 py-2 text-[11px] font-bold text-primary-700 sm:block">
        31% growth
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="relative overflow-hidden bg-[#fbfaf8] pt-24 pb-8 sm:pt-32 sm:pb-10">
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(#d1d1d1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="lg:hidden">
          <GrowthDashboard />
        </div>
        <div className="hidden justify-center lg:col-start-2 lg:row-start-1 lg:flex">
          <AboutStop />
        </div>

        <div data-reveal="left" className="lg:col-start-1 lg:row-start-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-700">
            <span className="h-2 w-2 rounded-full bg-primary-500" />
            Why Bizneeti
          </div>
          <h2 id="why-title" className="font-display mt-5 max-w-xl text-4xl font-extrabold leading-[1.08] text-ink-950 sm:text-5xl lg:text-[3.5rem]">
            Built for growth.
            <span className="mt-1 block text-primary-500">Driven by results.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink-600 sm:text-lg">
            Bizneeti Services is a full-service digital marketing agency based in Patna, Bihar. We blend
            creative content with hard data to build campaigns that bring real enquiries, real customers
            and real revenue — for local businesses and growing brands across India.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {WHY.map((p) => (
              <li key={p} className="group flex min-h-20 items-start gap-3 rounded-2xl border border-ink-950/[0.08] bg-white p-4 text-[14px] font-bold leading-5 text-ink-800 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-[0_18px_35px_-24px_rgba(249,93,21,.45)]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600 transition group-hover:bg-primary-500 group-hover:text-white">
                  <CheckCircle2 className="h-4 w-4" aria-hidden />
                </span>
                <span className="pt-1">{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href={waLink('Hi Bizneeti! I’d like to work with you on my business.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-ink-950 px-7 py-4 text-base font-bold text-white shadow-[0_16px_35px_-18px_rgba(13,13,13,.8)] transition duration-300 hover:-translate-y-1 hover:bg-primary-600"
            >
              Work With Us
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition group-hover:translate-x-1 group-hover:bg-white/20">
                <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </a>
            <p className="flex items-center gap-2 text-sm font-semibold text-ink-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Free strategy call
            </p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <div data-reveal="up" className="overflow-hidden rounded-[1.75rem] bg-ink-950 px-5 py-6 sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="shrink-0">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-400">Industry experience</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">Built for businesses like yours</h3>
            </div>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {INDUSTRIES.map((ind, index) => (
                <li
                  key={ind}
                  className="flex min-h-12 items-center rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 text-xs font-semibold leading-4 text-white/75 transition duration-300 hover:-translate-y-0.5 hover:border-primary-500/50 hover:bg-primary-500/10 hover:text-white"
                  style={{ '--d': `${index * 35}ms` } as CSSProperties}
                >
                  {ind}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
