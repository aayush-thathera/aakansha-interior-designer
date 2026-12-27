import { useEffect, useState } from 'react'
import { needsConsent, setConsent } from '../../utils/analytics'

/** Appears only when analytics has been configured and the visitor has not answered yet. */
export function Consent() {
  const [show, set] = useState(false)
  // Asked after the page has settled, so it is never part of the built HTML or in the way of the first view.
  useEffect(() => { const id = window.setTimeout(() => set(needsConsent()), 1500); return () => clearTimeout(id) }, [])
  if (!show) return null
  const answer = (yes: boolean) => { setConsent(yes); set(false) }
  return (
    <section aria-label="Privacy choice" className="on-dark fixed inset-x-4 bottom-4 z-30 max-w-md bg-night p-6 text-ivory sm:left-auto">
      <p className="small">May we count visits to improve this website? No recordings, no personal details.</p>
      <div className="mt-4 flex gap-3">
        <button type="button" className="btn btn-line flex-1" onClick={() => answer(false)}>No, thank you</button>
        <button type="button" className="btn btn-line flex-1" onClick={() => answer(true)}>Allow</button>
      </div>
    </section>
  )
}
