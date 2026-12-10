const channels = ['SEO', 'Google Ads', 'Meta Ads', 'Instagram', 'YouTube', 'Local SEO', 'Content', 'Websites'];
const outcomes = ['More leads', 'Lower cost per lead', 'Higher rankings', 'Better ROAS', 'Real customers', 'Brand recall'];

function Tape({
  items,
  className,
  trackClass,
  sep,
}: {
  items: readonly string[];
  className: string;
  trackClass: string;
  sep: string;
}) {
  return (
    <div className={`overflow-hidden py-4 ${className}`}>
      <div className={`flex w-max ${trackClass}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 || undefined}>
            {items.map((item) => (
              <li key={item} className="flex items-center">
                <span className="font-display whitespace-nowrap px-6 text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
                  {item}
                </span>
                <span className={`h-2.5 w-2.5 rotate-45 ${sep}`} aria-hidden />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Marketing channels we manage" className="relative overflow-hidden bg-white py-10">
      <div className="-mx-4 -rotate-2">
        <Tape items={channels} className="bg-primary-500 text-white" trackClass="marquee" sep="bg-white" />
      </div>
      <div className="-mx-4 -mt-2 rotate-[1.5deg]">
        <Tape items={outcomes} className="bg-ink-950 text-white" trackClass="marquee-rev" sep="bg-primary-500" />
      </div>
    </section>
  );
}
