/** Brand logo: real mark from /public/logo.png (optimised copy: logo-mark.png) + wordmark text. */
export default function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <span className="logo">
      <img src="/logo-mark.png" alt="" width={36} height={40} className="logo-mark" decoding="async" />
      <span className={`logo-word ${compact ? 'is-compact' : ''} ${dark ? 'text-white' : 'text-ink-950'}`}>
        <span>
          Bizneeti<span className="text-primary-500">.</span>
        </span>{' '}
        <span>Services</span>
      </span>
    </span>
  );
}
