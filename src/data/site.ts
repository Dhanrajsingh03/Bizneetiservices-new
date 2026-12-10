// Single source of truth for business details + page content.
// Used by the UI *and* by the JSON-LD structured data, so they never drift apart.

export const SITE = {
  name: 'Bizneeti Services',
  url: 'https://bizneetiservices.com',
  tagline: 'Growth is not luck. We engineer it.',
  description:
    'Bizneeti Services is a results-driven digital marketing agency in Patna, Bihar. SEO, Google & Meta ads, social media marketing, content and websites that turn clicks into customers.',
  email: 'hello@bizneetiservices.com',
  phones: [
    { display: '+91 76338 08697', tel: '+917633808697' },
    { display: '+91 78706 46277', tel: '+917870646277' },
  ],
  whatsapp: 'https://wa.me/919031845801',
  address: {
    street: '5th Floor, Basant Enclave, Boring Canal Rd, near Maruti Suzuki Alankar, Rajapur, Buddha Colony',
    city: 'Patna',
    region: 'Bihar',
    postalCode: '800001',
    country: 'IN',
  },
  mapUrl: 'https://maps.app.goo.gl/YAQwSV1aHc7TWhh59',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/bizneetiservices/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/bizneetiservices/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61583067101707' },
    { label: 'YouTube', href: 'https://www.youtube.com/@bizneetiservices' },
  ],
  contactApi: 'https://api.bizneetiservices.com/api/v1/contact',
} as const;

export const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Results', href: '#results' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'FAQ', href: '#faq' },
] as const;

// Real figures from the client's existing site — do not inflate.
export const STATS = [
  { value: 20, suffix: '+', label: 'Happy clients' },
  { value: 95, suffix: '%', label: 'Project success rate' },
  { value: 4, suffix: '+', label: 'Years of expertise' },
  { value: 24, suffix: 'h', label: 'Reply on every enquiry' },
] as const;

export type ServiceKey = 'seo' | 'ads' | 'social' | 'content' | 'web' | 'brand';

export const SERVICES: { key: ServiceKey; title: string; desc: string; points: string[] }[] = [
  {
    key: 'seo',
    title: 'SEO & Local SEO',
    desc: 'Rank on page one for the searches your customers actually type — including “near me” searches across Patna and Bihar.',
    points: ['Technical & on-page SEO', 'Google Business Profile', 'Keyword & content strategy'],
  },
  {
    key: 'ads',
    title: 'Google & Meta Ads',
    desc: 'Performance campaigns on Google, Facebook, Instagram and YouTube, tuned for cost-per-lead — not vanity clicks.',
    points: ['Search & display ads', 'Lead-gen campaigns', 'Retargeting & A/B tests'],
  },
  {
    key: 'social',
    title: 'Social Media Marketing',
    desc: 'Scroll-stopping reels, creatives and community management that turn followers into paying customers.',
    points: ['Content calendars', 'Reels & creatives', 'Page management'],
  },
  {
    key: 'content',
    title: 'Content & Copywriting',
    desc: 'Blogs, ad copy and landing-page words written to rank on Google and persuade the reader to act.',
    points: ['SEO blog writing', 'Ad & landing copy', 'Email sequences'],
  },
  {
    key: 'web',
    title: 'Website Design & Development',
    desc: 'Fast, mobile-first websites built for SEO and conversions — WordPress, Shopify or fully custom.',
    points: ['Business websites', 'E-commerce stores', 'Landing pages'],
  },
  {
    key: 'brand',
    title: 'Branding & Packaging',
    desc: 'Logos, brand identity and packaging that make your business look as good as it actually is.',
    points: ['Logo & identity', 'Packaging design', 'Brand guidelines'],
  },
];

// Hero wheel: marketing creatives that showcase what we build (not client claims).
// Swap in real portfolio pieces later — same shape.
export type WorkVisual = 'search' | 'chart' | 'post' | 'pin' | 'play' | 'type';
export const HERO_WORK: {
  tag: string;
  title: string;
  line: string;
  visual: WorkVisual;
  theme: 'cream' | 'orange' | 'ink' | 'white' | 'peach' | 'rust';
}[] = [
  { tag: 'SEO', title: 'Rank where customers search.', line: 'Technical + local SEO', visual: 'search', theme: 'cream' },
  { tag: 'Meta Ads', title: 'Ads that pay for themselves.', line: 'Facebook & Instagram', visual: 'chart', theme: 'orange' },
  { tag: 'Reels', title: 'Stop the scroll.', line: 'Short-form video', visual: 'post', theme: 'ink' },
  { tag: 'Local SEO', title: 'Own every “near me”.', line: 'Google Business Profile', visual: 'pin', theme: 'white' },
  { tag: 'YouTube', title: 'Be unskippable.', line: 'Video campaigns', visual: 'play', theme: 'rust' },
  { tag: 'Branding', title: 'Look as good as you are.', line: 'Identity & packaging', visual: 'type', theme: 'peach' },
  { tag: 'Google Ads', title: 'Be there at “buy now”.', line: 'Search & Performance Max', visual: 'search', theme: 'white' },
  { tag: 'Analytics', title: 'Every rupee, tracked.', line: 'GA4 & dashboards', visual: 'chart', theme: 'ink' },
  { tag: 'Social', title: 'Followers → customers.', line: 'Content calendars', visual: 'post', theme: 'peach' },
  { tag: 'Websites', title: 'A sales team that never sleeps.', line: 'Fast, SEO-ready sites', visual: 'type', theme: 'orange' },
  { tag: 'Content', title: 'Words that convert.', line: 'Blogs & ad copy', visual: 'type', theme: 'cream' },
  { tag: 'Lead Gen', title: 'Enquiries on autopilot.', line: 'Funnels & WhatsApp', visual: 'pin', theme: 'rust' },
];

export const PROCESS = [
  {
    title: 'Audit',
    kicker: 'Find the leaks',
    desc: 'We study your website, ads, competitors and Google rankings to find exactly where you are losing customers.',
    metric: 'Free growth audit',
  },
  {
    title: 'Strategy',
    kicker: 'Plan the funnel',
    desc: 'A custom roadmap with clear KPIs — which channels, what budget, which leads to chase first. No copy-paste playbooks.',
    metric: 'Clear KPIs from day one',
  },
  {
    title: 'Launch',
    kicker: 'Go live, fast',
    desc: 'Campaigns, content and creatives go live quickly, then get tested and tuned every week.',
    metric: 'Weekly optimisation',
  },
  {
    title: 'Scale',
    kicker: 'Double down',
    desc: 'Winners get more budget, losers get cut. Your marketing spend only flows towards what brings revenue.',
    metric: 'Transparent reports',
  },
] as const;

export const WHY = [
  'One dedicated account manager for your brand',
  'Transparent reports — every rupee accounted for',
  'In-house designers, ad experts and SEO specialists',
  'Local Patna team you can actually meet',
] as const;

export const INDUSTRIES = [
  'Local shops & retail',
  'D2C & e-commerce',
  'Education & coaching',
  'Real estate',
  'Clinics & healthcare',
  'Restaurants & cafés',
  'Startups',
  'Service businesses',
] as const;

export const FAQS = [
  {
    q: 'What does Bizneeti Services do?',
    a: 'Bizneeti Services is a digital marketing agency in Patna, Bihar. We help businesses get more customers online through SEO, Google and Meta ads, social media marketing, content writing, website development and branding.',
  },
  {
    q: 'How much does digital marketing cost in Patna?',
    a: 'It depends on your goals and the channels you need. We build plans for small local businesses as well as growing brands, and we share a clear monthly quote after a free audit — no hidden charges.',
  },
  {
    q: 'How long does SEO take to show results?',
    a: 'Most businesses start seeing movement in rankings within 2–3 months, with stronger traffic and lead growth in 4–6 months. Local SEO and Google Business Profile improvements are often faster.',
  },
  {
    q: 'Do you run Google Ads and Facebook/Instagram Ads?',
    a: 'Yes. We plan, launch and manage campaigns on Google Search, YouTube, Facebook and Instagram, optimised for leads and sales rather than just clicks or likes.',
  },
  {
    q: 'Do you work with businesses outside Patna?',
    a: 'Yes. Our office is in Patna, but we work with businesses across Bihar and India. Everything — reporting, calls and approvals — can be handled online.',
  },
  {
    q: 'How do I get the free audit?',
    a: 'Fill in the form on this page, call us or message us on WhatsApp. We reply within 24 hours with a no-fluff breakdown of what is working, what is broken and where the quickest wins are.',
  },
] as const;

/** WhatsApp chat link with a pre-filled message. */
export const waLink = (msg: string) => `${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
export const WA_AUDIT = waLink('Hi Bizneeti! I’d like a free growth audit for my business.');

/** Starter packages (prices in INR, "starting at"). Also published as schema.org Offers. */
export type OfferKey = 'bizai' | 'landing' | 'website' | 'ads';
export const OFFERS: {
  key: OfferKey;
  kicker: string;
  name: string;
  short: string;
  title: string;
  desc: string;
  price: number;
  points: string[];
}[] = [
  {
    key: 'bizai',
    kicker: 'New · AI automation',
    name: 'Biz AI',
    short: 'Biz AI',
    title: 'Automate your sales process with AI.',
    desc: 'AI-powered WhatsApp API with an integrated CRM: every enquiry answered, tracked and followed up automatically.',
    price: 1999,
    points: ['AI replies on WhatsApp, 24/7', 'Built-in CRM for every lead', 'Automated follow-ups'],
  },
  {
    key: 'landing',
    kicker: 'Landing pages',
    name: 'High-Converting Landing Pages',
    short: 'Landing Pages',
    title: 'Landing pages that turn visitors into customers.',
    desc: 'Create high-converting landing pages that turn visitors into customers.',
    price: 1999,
    points: ['Mobile-first & fast', 'Built around one clear action', 'Leads straight to WhatsApp'],
  },
  {
    key: 'website',
    kicker: 'Websites',
    name: 'Lead Generation Websites',
    short: 'Lead Gen Websites',
    title: 'A business website that brings you leads.',
    desc: 'Build your business website and turn visitors into potential customers.',
    price: 5999,
    points: ['Complete business website', 'Enquiry forms on every page', 'SEO-ready from day one'],
  },
  {
    key: 'ads',
    kicker: 'Meta & Google Ads',
    name: 'Meta & Google Ads Lead Generation',
    short: 'Meta & Google Ads',
    title: 'Qualified leads from Meta & Google Ads.',
    desc: 'Start generating qualified leads with powerful Meta & Google Ads campaigns.',
    price: 2999,
    points: ['Facebook, Instagram & Google', 'Targeted at real buyers', 'Clear lead reporting'],
  },
];
export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
