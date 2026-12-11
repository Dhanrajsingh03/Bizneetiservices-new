import { SITE, SERVICES, FAQS, OFFERS } from './site';

// JSON-LD structured data. Injected into <head> at build time by scripts/prerender.mjs
// (never shipped in the JS bundle).
export function schemaJson(pathname = '/'): string {
  const a = SITE.address;
  const graph: Record<string, unknown>[] = [
    {
      '@type': ['ProfessionalService', 'LocalBusiness'],
      '@id': `${SITE.url}/#business`,
      name: SITE.name,
      url: `${SITE.url}/`,
      description: SITE.description,
      slogan: SITE.tagline,
      logo: `${SITE.url}/logo.png`,
      image: `${SITE.url}/og-image.png`,
      email: SITE.email,
      telephone: SITE.phones.map((p) => p.tel),
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.city,
        addressRegion: a.region,
        postalCode: a.postalCode,
        addressCountry: a.country,
      },
      hasMap: SITE.mapUrl,
      areaServed: [
        { '@type': 'City', name: 'Patna' },
        { '@type': 'State', name: 'Bihar' },
        { '@type': 'Country', name: 'India' },
      ],
      sameAs: SITE.socials.map((s) => s.href),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Digital marketing services',
        itemListElement: [
          // packages with "starting at" prices
          ...OFFERS.map((o) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: o.name, description: o.desc },
            priceSpecification: { '@type': 'PriceSpecification', minPrice: o.price, priceCurrency: 'INR' },
          })),
          ...SERVICES.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: s.desc },
          })),
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE.url}/#business` },
    },
  ];
  if ((pathname.replace(/\/+$/, '') || '/') === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  // Escape "<" so the JSON can never close the <script> tag early.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
