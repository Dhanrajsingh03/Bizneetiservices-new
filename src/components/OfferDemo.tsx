import type { CSSProperties } from 'react';
import { Bot, CheckCircle2, MousePointer2, TrendingUp, Zap } from 'lucide-react';
import type { OfferKey } from '@/data/site';

const v = (o: Record<string, string | number>) => o as CSSProperties;

/** Live CSS-only demo for each package (decorative). Animations run when the parent has [data-on]. */
export default function OfferDemo({ k }: { k: OfferKey }) {
  switch (k) {
    case 'bizai':
      return (
        <div className="dm dm-ai" aria-hidden>
          <div className="dm-phone">
            <p className="dm-head">
              <span className="dm-ava">
                <Bot />
              </span>
              <span>
                <b>Biz AI</b>
                <small>online · replies instantly</small>
              </span>
            </p>
            <p className="dm-msg is-in" style={v({ '--t': '0.3s' })}>
              Hi! What are your prices? 🙂
            </p>
            <p className="dm-msg is-out has-typing" style={v({ '--t': '0.9s' })}>
              <span className="dm-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="dm-txt">Hi! Here are our packages 👇 Want me to book a quick call?</span>
            </p>
            <p className="dm-msg is-in" style={v({ '--t': '2.5s' })}>
              Yes, today 5 PM
            </p>
            <p className="dm-msg is-out" style={v({ '--t': '3.2s' })}>
              Done ✅ Call booked for 5 PM
            </p>
          </div>
          <p className="dm-toast" style={v({ '--t': '3.7s' })}>
            <CheckCircle2 /> New lead added to CRM
          </p>
        </div>
      );
    case 'landing':
      return (
        <div className="dm dm-landing" aria-hidden>
          <div className="dm-browser">
            <p className="dm-url">
              <i />
              <i />
              <i />
              <span>yourbrand.in/offer</span>
            </p>
            <div className="dm-lp">
              <i className="dm-blk" style={v({ '--t': '0.2s', '--w': '70%' })} />
              <i className="dm-blk is-o" style={v({ '--t': '0.35s', '--w': '48%' })} />
              <i className="dm-blk is-thin" style={v({ '--t': '0.5s', '--w': '58%' })} />
              <span className="dm-btn" style={v({ '--t': '0.7s' })}>
                Claim offer
              </span>
              <div className="dm-tiles">
                <i style={v({ '--t': '0.85s' })} />
                <i style={v({ '--t': '0.95s' })} />
                <i style={v({ '--t': '1.05s' })} />
              </div>
            </div>
            <span className="dm-cursor">
              <MousePointer2 />
            </span>
          </div>
          <p className="dm-toast" style={v({ '--t': '2.6s' })}>
            <Zap /> +1 lead · just now
          </p>
        </div>
      );
    case 'website':
      return (
        <div className="dm dm-site" aria-hidden>
          <div className="dm-browser">
            <p className="dm-url">
              <i />
              <i />
              <i />
              <span>yourbusiness.com</span>
            </p>
            <div className="dm-web">
              <p className="dm-nav">
                <b />
                <i />
                <i />
                <i />
              </p>
              <div className="dm-cols">
                <div>
                  <i className="dm-blk" style={v({ '--t': '0.2s', '--w': '90%' })} />
                  <i className="dm-blk is-o" style={v({ '--t': '0.35s', '--w': '70%' })} />
                  <i className="dm-blk is-thin" style={v({ '--t': '0.5s', '--w': '80%' })} />
                  <i className="dm-blk is-thin" style={v({ '--t': '0.6s', '--w': '60%' })} />
                </div>
                <div className="dm-form">
                  <small>Get a free quote</small>
                  <span className="dm-field" style={v({ '--t': '0.9s' })}>
                    <i />
                  </span>
                  <span className="dm-field" style={v({ '--t': '1.4s' })}>
                    <i />
                  </span>
                  <span className="dm-send">Send enquiry</span>
                </div>
              </div>
            </div>
          </div>
          <p className="dm-toast" style={v({ '--t': '2.4s' })}>
            <CheckCircle2 /> Enquiry received
          </p>
        </div>
      );
    default:
      return (
        <div className="dm dm-ads" aria-hidden>
          <div className="dm-chart">
            <p className="dm-chart-head">
              <b>Leads this week</b>
              <span>
                <TrendingUp /> Rising
              </span>
            </p>
            <div className="dm-bars">
              {[28, 40, 36, 55, 50, 72, 92].map((h, i) => (
                <i key={i} style={v({ '--h': `${h}%`, '--t': `${0.2 + i * 0.12}s` })} />
              ))}
            </div>
            <p className="dm-src">
              <span className="is-meta">Meta Ads</span>
              <span className="is-google">Google Ads</span>
            </p>
          </div>
          <p className="dm-toast" style={v({ '--t': '1.6s' })}>
            <Zap /> Qualified lead from Google
          </p>
        </div>
      );
  }
}
