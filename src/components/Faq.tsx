import type { CSSProperties } from 'react';
import { ArrowUpRight, MessageCircle, Plus, Sparkles } from 'lucide-react';
import { FAQS, waLink } from '@/data/site';
import { FaqStop } from './TravelCards';

// Native <details>: zero JS, answers stay in the HTML for Google (FAQPage schema mirrors this list).
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative isolate overflow-hidden bg-[#fbfaf8] py-24 text-ink-950 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-primary-100/70 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-primary-100/60 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#d1d1d1_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div data-reveal="left" className="lg:sticky lg:top-28 lg:self-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            The helpful stuff
          </div>
          <h2 id="faq-title" className="font-display mt-5 text-4xl font-extrabold leading-[1.08] text-ink-950 sm:text-5xl">
            Good questions.
            <span className="mt-1 block text-primary-500">Clear answers.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-ink-600 sm:text-lg">
            Get the details on working with our team, growing your business, and what to expect from your marketing.
          </p>

          <a
            href={waLink('Hi Bizneeti! I have a question about your services.')}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-3 rounded-full border border-ink-950/10 bg-white py-2 pl-2 pr-5 text-sm font-bold text-ink-950 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md lg:hidden"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white transition group-hover:scale-105">
              <MessageCircle className="h-4 w-4" aria-hidden />
            </span>
            Still have a question?
            <ArrowUpRight className="h-4 w-4 text-primary-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
          <p className="mt-3 pl-3 text-xs font-medium text-ink-500 lg:hidden">Chat with our Patna team on WhatsApp</p>

          <div className="mt-5 hidden lg:block">
            <FaqStop />
          </div>
        </div>

        <div>
          <div className="mb-5 flex items-center justify-between border-b border-ink-950/10 pb-4">
            <p className="text-sm font-bold text-ink-800">Frequently asked questions</p>
            <span className="rounded-full border border-ink-950/[0.08] bg-white px-3 py-1.5 text-xs font-semibold text-ink-500">
              {String(FAQS.length).padStart(2, '0')} answers
            </span>
          </div>

          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                data-reveal="up"
                style={{ '--d': `${i * 65}ms` } as CSSProperties}
                className="group relative overflow-hidden rounded-[1.4rem] border border-ink-950/[0.08] bg-white px-5 shadow-[0_8px_24px_-20px_rgba(13,13,13,.22)] transition duration-300 hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-[0_18px_38px_-24px_rgba(249,93,21,.3)] open:border-primary-300 open:shadow-[0_20px_45px_-28px_rgba(249,93,21,.32)] sm:px-7"
                open={i === 0}
              >
                <summary className="flex min-h-[76px] cursor-pointer items-center gap-4 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-50 text-xs font-extrabold tracking-wide text-ink-400 transition-colors group-open:bg-primary-500 group-open:text-white" aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display flex-1 text-[15px] font-bold leading-6 text-ink-950 sm:text-lg">{f.q}</h3>
                  <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-50 text-ink-600 transition-all duration-300">
                    <Plus className="h-4 w-4" aria-hidden />
                  </span>
                </summary>
                <p className="faq-answer max-w-2xl pb-6 pl-14 pr-2 text-sm leading-7 text-ink-600 sm:pl-[3.5rem] sm:text-[15px]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
