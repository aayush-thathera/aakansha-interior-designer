/** Two A forms share one threshold: where they cross, a lit doorway appears. */
export function Monogram({ className = '', title, animate }: { className?: string; title?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 88 72" className={`${animate ? 'mono-draw' : ''} ${className}`} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} fill="none">
      {title && <title>{title}</title>}
      <g stroke="currentColor" strokeLinejoin="miter" strokeMiterlimit="8">
        <path pathLength="1" strokeWidth="1.6" d="M4 68 31 5" />
        <path pathLength="1" strokeWidth="1.6" d="M30 68 57 5" />
      </g>
      <g fill="currentColor">
        <path className="mono-fill" d="M29.6 5h3.6L60.4 68h-6.6z" />
        <path className="mono-fill" d="M55.6 5h3.6L86.4 68h-6.6z" />
      </g>
      <path className="mono-door" stroke="var(--color-gold)" strokeWidth="1.6" pathLength="1" d="M37.5 68V57.5a5.6 5.6 0 0 1 11.2 0V68" />
    </svg>
  )
}
export function Wordmark({ className = '' }: { className?: string }) {
  return <span className={`wordmark ${className}`}>AAKANKSHA</span>
}
