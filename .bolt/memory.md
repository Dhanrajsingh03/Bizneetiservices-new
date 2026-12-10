# Project memory

## Product intent & audience

- Animated scroll-driven marketing site for **Bizneeti Services**, a digital marketing agency.
- Audience: prospective clients evaluating the agency; goal is lead generation (contact form with budget selector).

## Brand personality & voice

- Professional, confident, results-oriented. Hero tagline: "Growth Is Not Luck. We Engineer It."
- Bold agency tone (stat-driven claims like "340% traffic growth", "7+ years" badge).

## Visual design & UX direction

- **White theme (per user request)**: light/white base across all sections including hero, process, stats, contact, footer; soft grey backgrounds and white cards with soft shadows. Orange used as the accent for headlines, buttons, icons, count-up numbers, and the marquee band.
- Typography: **Plus Jakarta Sans** for headings — modern corporate feel (replaced earlier quirky display font).
- Scroll animations kept and polished: word-by-word hero headline, slide-up/lift service cards, step-by-step process reveal, count-up stat counters, sliding image reveals, orange services marquee (pauses on hover).
- Fixed header that gains a white frosted bar + shadow on scroll.
- Sections: hero (stat cards, pulsing badge), marquee, services grid (6 cards), process (4 numbered steps), about (team photo), testimonials, contact form (budget selector, thank-you state), footer.
- Fully responsive mobile → desktop; Lucide icons; Tailwind for styling.
- No dark sections currently; user may request one (e.g., black footer) for contrast later.

## Decisions, constraints & rationale

- Built with Vite + React, JSX, Tailwind, lucide-react; `@/` path alias for imports.
- Custom scroll-reveal and counter hooks implemented (no animation libraries added).
- Theme deliberately migrated from black/orange/white to white/orange to match user's explicit request ("white theme… professional font… scroll animation").
- Contact form submission shows an in-UI thank-you confirmation — **no backend persistence yet**.

## Open questions & assumptions

- User's informal Hinglish style; keep replies in English but casual-friendly.
- Contact form leads are not stored anywhere; backend/database integration may be requested.
- Service list, testimonials, stats, and team photo are placeholders and may need real client content.
- Whether client wants a dark accent section (e.g., black footer) or additional pages (blog, case studies) long-term.