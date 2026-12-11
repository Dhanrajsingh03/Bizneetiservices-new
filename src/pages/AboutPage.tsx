import type { CSSProperties } from 'react';
import { ArrowDown, ArrowRight, BarChart3, CheckCircle2, Lightbulb, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { INDUSTRIES, PROCESS, WA_AUDIT, waLink } from '@/data/site';

const PILLARS = [
  {
    icon: Lightbulb,
    title: 'Strategy before spend',
    body: 'We start with your business goals, customers, and current challenges before choosing the right channels.',
  },
  {
    icon: Sparkles,
    title: 'Creativity with a purpose',
    body: 'Content and campaigns should earn attention, communicate clearly, and give people a useful next step.',
  },
  {
    icon: ShieldCheck,
    title: 'Clarity at every step',
    body: 'Transparent reporting and a dedicated account manager keep the work understandable and accountable.',
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      <section id="top" aria-labelledby="about-title" className="relative isolate overflow-hidden bg-[#fbfaf8] pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(#d1d1d1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden />
        <div className="pointer-events-none absolute -left-40 top-28 -z-10 h-[28rem] w-[28rem] rounded-full bg-primary-100/70 blur-[110px]" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div data-reveal="left">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary-700">
              <span className="h-2 w-2 rounded-full bg-primary-500" />
              About Bizneeti Services
            </div>
            <h1 id="about-title" className="font-display mt-6 max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-950 sm:text-6xl">
              Good marketing should move your business
              <span className="text-primary-500"> forward.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              We are a full-service digital marketing agency based in Patna, Bihar. We bring strategy, creative work, and performance data together to help businesses attract customers and grow with confidence.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={WA_AUDIT}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-ink-950 px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-primary-600"
              >
                Get a free growth audit
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </a>
              <a href="#our-approach" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-ink-700 transition-colors hover:text-primary-600">
                Meet our approach <ArrowDown className="h-4 w-4" aria-hidden />
              </a>
            </div>
            <p className="mt-7 flex items-center gap-2 text-sm font-semibold text-ink-500">
              <MapPin className="h-4 w-4 text-primary-500" aria-hidden />
              Patna-based. Working with businesses across India.
            </p>
          </div>

          <div data-reveal="right" className="relative mx-auto w-full max-w-[530px]">
            <div className="absolute -inset-8 -z-10 rounded-full bg-primary-100/60 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] bg-ink-950 p-5 text-white shadow-[0_35px_80px_-36px_rgba(13,13,13,.55)] sm:p-7">
              <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/[0.08]" aria-hidden />
              <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-dashed border-primary-500/30" aria-hidden />
              <div className="relative flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-400">The growth roadmap</p>
                  <h2 className="mt-1.5 text-lg font-extrabold text-white sm:text-xl">A clear plan. Real progress.</h2>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-500/15 text-primary-300">
                  <BarChart3 className="h-5 w-5" aria-hidden />
                </span>
              </div>

              <div className="relative mt-5">
                <span className="absolute bottom-8 left-[1.15rem] top-8 w-px bg-gradient-to-b from-primary-500/70 via-primary-500/35 to-transparent" aria-hidden />
                <ol className="relative space-y-1">
                  {PROCESS.map((step, i) => (
                    <li
                      key={step.title}
                      data-reveal="up"
                      style={{ '--d': `${i * 100}ms` } as CSSProperties}
                      className="group relative flex gap-4 rounded-2xl px-2 py-3 transition-colors hover:bg-white/[0.04]"
                    >
                      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#171717] text-[11px] font-extrabold text-primary-300 transition-colors group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-white">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 pt-0.5">
                        <span className="block text-sm font-bold text-white">{step.title}</span>
                        <span className="mt-1 block text-xs leading-5 text-white/50">{step.kicker}</span>
                      </span>
                      <CheckCircle2 className="ml-auto mt-2 h-4 w-4 shrink-0 text-white/20 transition-colors group-hover:text-primary-400" aria-hidden />
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-3">
                <span className="text-xs font-semibold text-white/55">Built around your business goals</span>
                <span className="h-2 w-2 rounded-full bg-primary-500 shadow-[0_0_12px_rgba(249,93,21,.8)]" />
              </div>
            </div>
            <div className="float absolute -bottom-5 -left-2 rounded-2xl border border-ink-950/10 bg-white px-4 py-3 shadow-xl sm:-left-7">
              <p className="text-xs font-bold text-ink-900">Strategy meets creativity</p>
              <p className="mt-1 text-[11px] text-ink-500">Focused on meaningful outcomes</p>
            </div>
          </div>
        </div>
      </section>

      <section id="our-approach" aria-labelledby="approach-title" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div data-reveal="left">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-600">Who we are</p>
            <h2 id="approach-title" className="font-display mt-4 text-3xl font-extrabold leading-tight text-ink-950 sm:text-4xl">
              A local team with a growth-first mindset.
            </h2>
          </div>
          <div data-reveal="right" className="space-y-5 text-base leading-7 text-ink-600">
            <p>
              Bizneeti Services partners with local businesses and growing brands to make digital marketing clearer and more effective. From search visibility and paid campaigns to content, websites, and branding, we bring the right pieces together around each business.
            </p>
            <p>
              Our work is grounded in practical strategy, thoughtful creative, and transparent communication. You get a dedicated account manager, a team of specialists, and a plan that connects marketing activity to business goals.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {['Clear strategy', 'Creative thinking', 'Measurable work'].map((item) => (
                <span key={item} className="rounded-full border border-ink-950/10 bg-[#fbfaf8] px-4 py-2 text-xs font-bold text-ink-700">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="bg-[#f7f4ef] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div data-reveal="up" className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-600">What guides us</p>
            <h2 id="principles-title" className="font-display mt-4 text-3xl font-extrabold leading-tight text-ink-950 sm:text-5xl">
              Good work comes from clear thinking.
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-600">
              The principles behind how we plan, create, and improve your marketing.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, body }, i) => (
              <article
                key={title}
                data-reveal="up"
                style={{ '--d': `${i * 100}ms` } as CSSProperties}
                className="group rounded-[1.5rem] border border-ink-950/[0.08] bg-white p-6 shadow-[0_12px_35px_-30px_rgba(13,13,13,.35)] transition duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-[0_20px_40px_-28px_rgba(249,93,21,.35)] sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 transition duration-300 group-hover:rotate-[-5deg] group-hover:bg-primary-500 group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="font-display mt-6 text-xl font-extrabold text-ink-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-600">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="process-title" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div data-reveal="left">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-600">How we work</p>
              <h2 id="process-title" className="font-display mt-4 max-w-xl text-3xl font-extrabold leading-tight text-ink-950 sm:text-5xl">
                From first audit to lasting growth.
              </h2>
            </div>
            <p data-reveal="right" className="max-w-md text-sm leading-6 text-ink-600">
              A practical process keeps every project focused—from finding opportunities to building on what works.
            </p>
          </div>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <li
                key={step.title}
                data-reveal="up"
                style={{ '--d': `${i * 80}ms` } as CSSProperties}
                className="group relative overflow-hidden rounded-2xl border border-ink-950/10 bg-[#fbfaf8] p-5 transition duration-300 hover:-translate-y-1 hover:border-primary-300 hover:bg-white hover:shadow-[0_20px_40px_-28px_rgba(249,93,21,.35)] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold tracking-[0.16em] text-primary-600">STEP {String(i + 1).padStart(2, '0')}</span>
                  <ArrowRight className="h-4 w-4 text-ink-300 transition duration-300 group-hover:translate-x-1 group-hover:text-primary-500" aria-hidden />
                </div>
                <h3 className="font-display mt-8 text-xl font-extrabold text-ink-950">{step.title}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-ink-500">{step.kicker}</p>
                <p className="mt-4 text-sm leading-6 text-ink-600">{step.desc}</p>
                <p className="mt-6 border-t border-ink-950/[0.08] pt-4 text-xs font-bold text-primary-700">{step.metric}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="industries-title" className="bg-[#f7f4ef] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div data-reveal="left">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-600">Who we work with</p>
            <h2 id="industries-title" className="font-display mt-3 text-2xl font-extrabold text-ink-950 sm:text-3xl">
              Built for businesses like yours.
            </h2>
          </div>
          <ul data-reveal="right" className="flex max-w-3xl flex-wrap gap-2.5">
            {INDUSTRIES.map((industry) => (
              <li key={industry} className="rounded-full border border-ink-950/10 bg-white px-4 py-2.5 text-xs font-semibold text-ink-700 transition-colors hover:border-primary-300 hover:text-primary-700">
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-cta-title" className="bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-primary-500/20 blur-[90px]" aria-hidden />
          <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div data-reveal="left" className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-400">Let&rsquo;s make a plan</p>
              <h2 id="about-cta-title" className="font-display mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
                Find the next growth opportunity for your business.
              </h2>
            </div>
            <a
              data-reveal="right"
              href={waLink('Hi Bizneeti! I would like to discuss a growth plan for my business.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-primary-500 px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-primary-400"
            >
              Talk to our team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
