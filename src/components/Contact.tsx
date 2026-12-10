import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Send, CheckCircle2, Phone, Mail, MapPin, MessageCircle, Loader2, AlertCircle } from 'lucide-react';
import { SITE } from '@/data/site';
import { useBus } from '@/lib/bus';

const budgets = ['Under ₹25k / mo', '₹25k – ₹1L / mo', '₹1L+ / mo', 'Not sure yet'];

type Fields = { name: string; email: string; phone: string; company: string; budget: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

// Mirrors the API's validation (Bizneeti-api/middlewares/contactValidation.js) so leads are never rejected.
function validate(f: Fields): Errors {
  const e: Errors = {};
  const name = f.name.trim();
  if (!name) e.name = 'Please enter your name.';
  else if (!/^[a-zA-Z\s.'-]+$/.test(name)) e.name = 'Use letters only (no numbers or symbols).';
  else if (!name.includes(' ')) e.name = 'Please enter your full name (first & last).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email.';
  if (f.phone.trim() && !/^[+\d\s-]{8,16}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (f.company.trim() && !/^[a-zA-Z0-9\s&.-]+$/.test(f.company.trim())) e.company = 'Use letters, numbers, & . - only.';
  const msg = f.message.trim();
  if (msg.length < 20 || msg.split(/\s+/).length < 3) e.message = 'Tell us a little more (at least 20 characters).';
  return e;
}

const input =
  'mt-2 w-full rounded-xl border bg-ink-50/60 px-4 py-3 text-[15px] text-ink-950 placeholder:text-ink-400 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30';

export default function Contact() {
  const [f, setF] = useState<Fields>({ name: '', email: '', phone: '', company: '', budget: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  // A service picked on the travelling card / service cards pre-fills the goal box (only if empty)
  const picked = useBus<string>('bz:service', '');
  useEffect(() => {
    if (picked) setF((p) => (p.message.trim() ? p : { ...p, message: `I'm interested in ${picked}. ` }));
  }, [picked]);
  const [serverMsg, setServerMsg] = useState('');

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Honeypot: bots fill hidden fields, humans don't.
    if ((new FormData(e.currentTarget).get('website') as string)?.length) {
      setStatus('sent');
      return;
    }
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const extra = [f.phone.trim() && `Phone: ${f.phone.trim()}`, f.budget && `Budget: ${f.budget}`].filter(Boolean);
    const message = [f.message.trim(), extra.length ? `\n${extra.join('\n')}` : ''].join('').slice(0, 2000);

    setStatus('sending');
    try {
      const res = await fetch(SITE.contactApi, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name.trim(),
          email: f.email.trim(),
          ...(f.company.trim() ? { company: f.company.trim() } : {}),
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Something went wrong.');
      setStatus('sent');
    } catch (err) {
      setServerMsg(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  };

  const field = (k: keyof Fields) => ({
    value: f[k],
    onChange: set(k),
    'aria-invalid': !!errors[k] || undefined,
    'aria-describedby': errors[k] ? `${k}-err` : undefined,
    className: `${input} ${errors[k] ? 'border-red-500' : 'border-ink-950/15'}`,
  });
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <span id={`${k}-err`} className="mt-1.5 block text-xs font-medium text-red-600">
        {errors[k]}
      </span>
    ) : null;

  const contacts = [
    { icon: Phone, label: 'Call us', value: SITE.phones[0].display, href: `tel:${SITE.phones[0].tel}` },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with our team', href: SITE.whatsapp },
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: 'Visit', value: 'Boring Canal Rd, Patna', href: SITE.mapUrl },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="bg-grid bg-grid-fade absolute inset-0" aria-hidden />
      <div className="glow-orange absolute -left-48 top-1/4 h-[560px] w-[560px]" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div data-reveal="left">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-600">Let&rsquo;s talk</p>
          <h2 id="contact-title" className="font-display mt-3 text-4xl font-extrabold leading-tight text-ink-950 sm:text-5xl">
            Ready to grow? <br />
            <span className="text-primary-500">Your first audit is free.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-600">
            Tell us about your business and we&rsquo;ll get back within 24 hours with a no-fluff breakdown of
            what&rsquo;s working, what&rsquo;s broken, and where your fastest wins are.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-3 rounded-2xl border border-ink-950/10 bg-white p-4 transition-colors hover:border-primary-500/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-950 transition-colors group-hover:bg-primary-500">
                    <Icon className="h-4 w-4 text-primary-400 group-hover:text-white" aria-hidden />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-xs text-ink-500">{label}</span>
                    <span className="block truncate text-sm font-semibold text-ink-950">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="right">
          {status === 'sent' ? (
            <div role="status" className="flex h-full min-h-[460px] flex-col items-center justify-center rounded-3xl border border-primary-500/30 bg-white p-10 text-center shadow-xl">
              <CheckCircle2 className="h-16 w-16 text-primary-500" aria-hidden />
              <h3 className="font-display mt-6 text-2xl font-bold text-ink-950">Message sent!</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-600">
                Thanks for reaching out. Our team will get back to you within 24 hours with your free audit.
              </p>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-3xl border border-ink-950/10 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(13,13,13,0.25)] sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-ink-800">Full name *</span>
                  <input name="name" type="text" autoComplete="name" placeholder="First & last name" {...field('name')} />
                  {err('name')}
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-ink-800">Email *</span>
                  <input name="email" type="email" autoComplete="email" placeholder="you@company.com" {...field('email')} />
                  {err('email')}
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-ink-800">Phone</span>
                  <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" {...field('phone')} />
                  {err('phone')}
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-ink-800">Business name</span>
                  <input name="company" type="text" autoComplete="organization" placeholder="Your business" {...field('company')} />
                  {err('company')}
                </label>
              </div>

              <fieldset className="mt-5">
                <legend className="text-sm font-medium text-ink-800">Monthly budget</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {budgets.map((b) => (
                    <label key={b} className="cursor-pointer">
                      <input
                        type="radio"
                        name="budget"
                        value={b}
                        checked={f.budget === b}
                        onChange={set('budget')}
                        className="peer sr-only"
                      />
                      <span className="inline-block rounded-full border border-ink-950/15 px-4 py-2 text-xs font-medium text-ink-700 transition-colors hover:border-primary-500/60 peer-checked:border-primary-500 peer-checked:bg-primary-500 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary-500">
                        {b}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="mt-5 block">
                <span className="text-sm font-medium text-ink-800">What do you want to achieve? *</span>
                <textarea name="message" rows={4} placeholder="e.g. We want more enquiries from Google for our clinic in Patna…" {...field('message')} className={`${field('message').className} resize-none`} />
                {err('message')}
              </label>

              {/* Honeypot (hidden from humans) */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

              {status === 'error' && (
                <p role="alert" className="mt-5 flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>
                    {serverMsg} You can also call us on{' '}
                    <a className="font-semibold underline" href={`tel:${SITE.phones[0].tel}`}>
                      {SITE.phones[0].display}
                    </a>
                    .
                  </span>
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-primary-600 disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <>
                    Sending… <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                  </>
                ) : (
                  <>
                    Get My Free Audit
                    <Send className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1" aria-hidden />
                  </>
                )}
              </button>
              <p className="mt-4 text-center text-xs text-ink-500">No spam. No pushy sales calls. Just a clear plan.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
