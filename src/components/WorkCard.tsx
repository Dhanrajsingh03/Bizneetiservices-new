import { ArrowUpRight, Search, Heart, MapPin, Play, BarChart3 } from 'lucide-react';
import { HERO_WORK, type WorkVisual } from '@/data/site';

const pad = (n: number) => String(n).padStart(2, '0');

function Visual({ kind }: { kind: WorkVisual }) {
  switch (kind) {
    case 'search':
      return (
        <span className="wv wv-search">
          <span className="wv-bar">
            <Search className="h-3.5 w-3.5" /> best agency near me
          </span>
          <span className="wv-row is-top" />
          <span className="wv-row" />
          <span className="wv-row short" />
        </span>
      );
    case 'chart':
      return (
        <span className="wv wv-chart">
          {[38, 55, 47, 72, 88].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
          <BarChart3 className="wv-chart-icon h-4 w-4" />
        </span>
      );
    case 'post':
      return (
        <span className="wv wv-post">
          <span className="wv-post-img" />
          <span className="wv-post-meta">
            <Heart className="h-3.5 w-3.5 fill-current" /> 2.4k
          </span>
        </span>
      );
    case 'pin':
      return (
        <span className="wv wv-pin">
          <MapPin className="h-9 w-9" />
        </span>
      );
    case 'play':
      return (
        <span className="wv wv-play">
          <Play className="h-7 w-7 fill-current" />
        </span>
      );
    default:
      return <span className="wv wv-type">Aa</span>;
  }
}

/** Inside of a hero work card (used by the wheel and by the travelling card's first face). */
export function WorkCardBody({ index }: { index: number }) {
  const item = HERO_WORK[index];
  return (
    <>
      <span className={`wart theme-${item.theme}`}>
        <span className="wart-top">
          <span>{item.tag}</span>
          <span>
            {pad(index + 1)}/{pad(HERO_WORK.length)}
          </span>
        </span>
        <span className="wtitle">{item.title}</span>
        <Visual kind={item.visual} />
      </span>
      <span className="wcap">
        <span>
          {item.line}
          <small>{item.tag} · Bizneeti</small>
        </span>
        <span className="warrow">
          <ArrowUpRight aria-hidden />
        </span>
      </span>
    </>
  );
}
