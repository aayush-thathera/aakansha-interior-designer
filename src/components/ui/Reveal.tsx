import type { CSSProperties, ReactNode } from 'react'
import { useReveal } from '../../hooks'
export function Reveal({ children, className = '', image }: { children: ReactNode; className?: string; image?: boolean }) {
  const ref = useReveal<HTMLDivElement>()
  return <div ref={ref} className={`${image ? 'unveil' : 'reveal'} ${className}`}>{image ? <div className="unveil-plane h-full">{children}</div> : children}</div>
}

/** Turns its `.fold-plane` into place once. The still outer box is what the observer watches. `order` staggers neighbours. */
export function Fold({ children, className = '', order = 0, as: Tag = 'li' }: { children: ReactNode; className?: string; order?: number; as?: 'li' | 'div' }) {
  const ref = useReveal<HTMLLIElement & HTMLDivElement>()
  return <Tag ref={ref} className={`fold ${className}`} style={{ '--delay': `${order * 90}ms` } as CSSProperties}>{children}</Tag>
}
