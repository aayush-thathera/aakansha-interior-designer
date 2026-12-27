import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'

export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia(query); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb) },
    () => matchMedia(query).matches,
  )
}
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

export function usePageTitle(title: string, description?: string) {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = title === 'Home' ? 'AAKANKSHA | Interior architecture and design' : `${title} | AAKANKSHA`
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description, pathname])
}

/** Adds data-seen once, when the element first comes into view. One shared observer, no scroll listener. */
let io: IntersectionObserver | null = null
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    io ??= new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { (e.target as HTMLElement).dataset.seen = ''; io?.unobserve(e.target) }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
    io.observe(el)
    return () => io?.unobserve(el)
  }, [])
  return ref
}

export function useInView<T extends HTMLElement>(initial = true) {
  const ref = useRef<T>(null)
  const [inView, set] = useState(initial)
  useEffect(() => {
    if (!ref.current) return
    const o = new IntersectionObserver(([e]) => set(e.isIntersecting))
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return [ref, inView] as const
}
