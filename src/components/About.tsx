import type { CSSProperties } from 'react';
import { CheckCircle2, Heart, MessageCircle, Send, Bookmark, BellRing, ArrowRight } from 'lucide-react';
import { WHY, INDUSTRIES, waLink } from '@/data/site';
import { AboutStop } from './TravelCards';

function PostMockup() {
  return (
    <div data-reveal="left" className="relative isolate mx-auto w-full max-w-sm" aria-hidden>
      <div className="rotate-[-3deg] rounded-[1.75rem] border border-ink-950/10 bg-white p-3 shadow-[0_30px_60px_-24px_rgba(13,13,13,0.35)]">
        <div className="flex items-center gap-2.5 px-1 pb-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-sm font-extrabold text-white">B</span>
          <span className="text-sm font-semibold text-ink-950">bizneetiservices</span>
          <span className="ml-auto text-xs text-ink-400">Sponsored</span>
        </div>
        <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl bg-ink-950 p-6">
          <div className="glow-orange absolute -right-20 -top-20 h-64 w-64" />
          <span className="relative text-xs font-semibold uppercase tracking-[0.2em] text-primary-400">Our philosophy</span>
          <p className="font-display relative text-3xl font-extrabold leading-tight text-white">
            Marketing measured in <span className="text-primary-500">revenue</span>, not likes.
          </p>
          <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full bg-primary-500 px-3.5 py-1.5 text-xs font-semibold text-white">
            Book now <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
        <div className="flex items-center gap-4 px-1 pt-3 text-ink-950">
          <Heart className="h-5 w-5 fill-primary-500 text-primary-500" />
          <MessageCircle className="h-5 w-5" />
          <Send className="h-5 w-5" />
          <Bookmark className="ml-auto h-5 w-5" />
        </div>
        <p className="px-1 pt-2 text-xs text-ink-600">
          Liked by <span className="font-semibold text-ink-950">your next customer</span> and others
        </p>
      </div>

      <div className="pop-on-reveal absolute -bottom-6 -right-2 sm:-right-10" style={{ '--d': '0.9s' } as CSSProperties}>
        <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-ink-950/10">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50">
            <BellRing className="h-4 w-4 text-primary-600" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-ink-950">New lead received</span>
            <span className="block text-xs text-ink-500">via Instagram ad · just now</span>
          </span>
        </div>
      </div>

      <div className="absolute -left-6 -top-6 -z-10 h-28 w-28 rounded-full border-2 border-dashed border-primary-500/50" />
    </div>
  );
}

export default function About() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="lg:hidden">
          <PostMockup />
        </div>
        <div className="hidden justify-center lg:flex">
          <AboutStop />
        </div>

        <div data-reveal="right">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-600">Why Bizneeti</p>
          <h2 id="why-title" className="font-display mt-3 text-4xl font-extrabold leading-tight text-ink-950 sm:text-5xl">
            Marketers first. <span className="text-primary-500">Data-obsessed always.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-600">
            Bizneeti Services is a full-service digital marketing agency based in Patna, Bihar. We blend
            creative content with hard data to build campaigns that bring real enquiries, real customers
            and real revenue — for local businesses and growing brands across India.
          </p>
          <ul className="mt-8 space-y-4">
            {WHY.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] font-medium text-ink-800">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          <a
            href={waLink('Hi Bizneeti! I’d like to work with you on my business.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-ink-950 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-primary-600"
          >
            Work With Us <ArrowRight className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <h3 data-reveal="up" className="font-display text-center text-xl font-bold text-ink-950">
          Built for businesses like yours
        </h3>
        <ul data-reveal="up" style={{ '--d': '100ms' } as CSSProperties} className="mt-6 flex flex-wrap justify-center gap-3">
          {INDUSTRIES.map((ind) => (
            <li
              key={ind}
              className="rounded-full border border-ink-950/10 bg-ink-50 px-5 py-2.5 text-sm font-medium text-ink-700 transition-colors hover:border-primary-500 hover:bg-primary-50 hover:text-primary-700"
            >
              {ind}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
