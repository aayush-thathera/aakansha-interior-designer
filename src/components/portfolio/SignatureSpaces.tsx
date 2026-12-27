import { useRef, useState } from 'react'
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from 'framer-motion'
import { spaces } from '../../data/content'
import { track } from '../../utils/analytics'
import { Picture } from '../ui/Picture'

export function SignatureSpaces() {
  const [i, set] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const still = useReducedMotion()
  const s = spaces[i]
  const go = (n: number, focus = false) => {
    const next = (n + spaces.length) % spaces.length
    set(next); track('space_explored', { space: spaces[next].id })
    if (focus) tabs.current[next]?.focus()
  }
  return (
    <section aria-labelledby="spaces-title" className="bg-champagne py-section">
      <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-5">
          <h2 id="spaces-title" className="h2">Signature spaces</h2>
          <div role="tablist" aria-label="Rooms" className="mt-8 grid grid-cols-2 gap-x-6 lg:mt-auto lg:block lg:pt-14"
            onKeyDown={(e) => {
              const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
              if (step) { e.preventDefault(); go(i + step, true) }
            }}>
            {spaces.map((x, n) => (
              <button key={x.id} ref={(el) => { tabs.current[n] = el }} role="tab" id={`tab-${x.id}`} aria-selected={n === i} aria-controls="space-panel" tabIndex={n === i ? 0 : -1} onClick={() => go(n)}
                className="flex min-h-14 w-full items-center border-b rule text-left font-display text-[21px] leading-tight text-taupe-ink transition-colors duration-200 hover:text-espresso aria-selected:border-espresso aria-selected:text-espresso lg:text-[32px]">
                {x.name}
              </button>
            ))}
          </div>
        </div>
        <div role="tabpanel" id="space-panel" aria-labelledby={`tab-${s.id}`} className="lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[4/3] lg:aspect-[8/9] xl:aspect-square">
            <LazyMotion features={domAnimation} strict>
              <AnimatePresence initial={false}>
                <m.div key={s.id} className="absolute inset-0" style={{ transformOrigin: '0% 50%', transformPerspective: 1600 }} initial={still ? false : { rotateY: 82 }} animate={{ rotateY: 0 }}
                  exit={{ opacity: 0.999 }} transition={{ duration: still ? 0 : 0.85, ease: [0.23, 1, 0.32, 1] }}>
                  <Picture src={s.src} alt={s.alt} sizes="(min-width: 1024px) 56vw, 100vw" className="h-full" />
                </m.div>
              </AnimatePresence>
            </LazyMotion>
          </div>
          <p className="lead mt-5 max-w-[46ch]" aria-live="polite">{s.text}</p>
        </div>
      </div>
    </section>
  )
}
