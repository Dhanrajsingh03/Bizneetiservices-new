import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Phone, MessageCircle, Mail } from 'lucide-react';
import { NAV, SITE, WA_AUDIT } from '@/data/site';
import Logo from './Logo';

const SECTION_IDS = NAV.map((l) => l.href.slice(1));

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const navRef = useRef<HTMLElement>(null);
  const blobRef = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  // Scroll: pill state + hide on scroll down / show on scroll up (one rAF per frame)
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (Math.abs(y - lastY) > 8) {
          setHidden(y > lastY && y > 400);
          lastY = y;
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section → highlight its link
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    const top = document.getElementById('top');
    [top, ...SECTION_IDS.map((id) => document.getElementById(id)), document.getElementById('contact')].forEach(
      (el) => el && io.observe(el)
    );
    return () => io.disconnect();
  }, []);

  // Sliding highlight: sits under the active link, follows the hovered one
  const moveBlob = (el: HTMLElement | null | undefined) => {
    const b = blobRef.current;
    if (!b) return;
    if (!el) {
      b.style.opacity = '0';
      return;
    }
    b.style.opacity = '1';
    b.style.width = `${el.offsetWidth}px`;
    b.style.transform = `translate3d(${el.offsetLeft}px, 0, 0)`;
  };
  const activeLink = () => navRef.current?.querySelector<HTMLElement>(`a[href="#${active}"]`);
  useEffect(() => {
    moveBlob(activeLink());
    const onResize = () => moveBlob(activeLink());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // Mobile menu: Esc to close, lock page scroll while open
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Magnetic CTA (mouse only)
  const magnet = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    e.currentTarget.style.transform = `translate3d(${dx * 0.22}px, ${dy * 0.35}px, 0)`;
  };
  const unmagnet = () => ctaRef.current && (ctaRef.current.style.transform = '');

  const pill = scrolled && !open;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 px-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-5 ${
        hidden && !open ? '-translate-y-[130%]' : 'translate-y-0'
      }`}
    >
      <div
        className={`nav-shell relative z-10 mx-auto flex items-center justify-between transition-[max-width,margin,padding,background-color,box-shadow,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          pill
            ? 'mt-3 max-w-[68rem] rounded-full bg-white/95 py-2 pl-4 pr-2 shadow-[0_10px_40px_-12px_rgba(13,13,13,0.25),0_0_0_1px_rgba(13,13,13,0.06)]'
            : 'mt-0 max-w-7xl rounded-none bg-transparent px-2 py-5 sm:px-3'
        }`}
      >
        <a href="#top" className="nav-logo" aria-label="Bizneeti Services — back to top" onClick={() => setOpen(false)}>
          <Logo dark={open} />
        </a>

        <nav
          ref={navRef}
          aria-label="Main"
          className="relative hidden items-center lg:flex"
          onMouseLeave={() => moveBlob(activeLink())}
        >
          <span ref={blobRef} className="nav-blob" aria-hidden />
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-label={l.label}
              aria-current={active === l.href.slice(1) ? 'true' : undefined}
              onMouseEnter={(e) => moveBlob(e.currentTarget)}
              onFocus={(e) => moveBlob(e.currentTarget)}
              className="nav-link"
            >
              <span>{l.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${SITE.phones[0].tel}`}
            className="nav-call hidden lg:flex"
            aria-label={`Call Bizneeti Services on ${SITE.phones[0].display}`}
          >
            <Phone className="h-4 w-4" aria-hidden />
          </a>
          <a
            ref={ctaRef}
            href={WA_AUDIT}
            target="_blank" rel="noopener noreferrer"
            className="nav-cta hidden sm:inline-flex"
            onPointerMove={magnet}
            onPointerLeave={unmagnet}
            onClick={() => setOpen(false)}
          >
            <span className="relative z-10">Free Audit</span>
            <span className="nav-cta-icon" aria-hidden>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>

          <button
            type="button"
            className={`nav-burger lg:hidden ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <span />
            <span />
          </button>
        </div>

        <div className={`scroll-progress absolute bottom-0 h-[2px] rounded-full bg-primary-500 ${pill ? 'inset-x-8' : 'inset-x-0'}`} aria-hidden />
      </div>

    </header>

      {/* Mobile / tablet full-screen menu: circle reveal from the burger */}
      <div id="mobile-nav" className={`nav-overlay lg:hidden ${open ? 'is-open' : ''}`} {...(open ? {} : { inert: '' })}>
        <div className="bg-dots-light absolute inset-0" aria-hidden />
        <nav aria-label="Mobile" className="relative flex flex-1 flex-col justify-center px-6 sm:px-10">
          {[...NAV, { label: 'Contact', href: '#contact' }].map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`nav-big ${active === l.href.slice(1) ? 'is-active' : ''}`}
              style={{ '--i': i } as CSSProperties}
            >
              <span className="nav-big-no">{String(i + 1).padStart(2, '0')}</span>
              {l.label}
              <ArrowUpRight className="nav-big-arrow" aria-hidden />
            </a>
          ))}
        </nav>
        <div className="nav-overlay-foot relative px-6 pb-8 sm:px-10" style={{ '--i': 7 } as CSSProperties}>
          <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 py-4 font-semibold text-white">
            Get My Free Growth Audit <ArrowUpRight className="h-5 w-5" aria-hidden />
          </a>
          <div className="mt-5 grid grid-cols-3 gap-2 text-sm">
            <a href={`tel:${SITE.phones[0].tel}`} className="nav-quick">
              <Phone className="h-4 w-4" aria-hidden /> Call
            </a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="nav-quick">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
            <a href={`mailto:${SITE.email}`} className="nav-quick">
              <Mail className="h-4 w-4" aria-hidden /> Email
            </a>
          </div>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/50">
            {SITE.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary-400">
                {s.label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </>
  );
}
