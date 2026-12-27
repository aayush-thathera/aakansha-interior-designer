import credits from '../data/credits.json'
import { analyticsConfigured, setConsent } from '../utils/analytics'
import { usePageTitle } from '../hooks'
import { useState } from 'react'

const people = [...credits.reduce((m, c) => m.set(c.by, [...(m.get(c.by) ?? []), c]), new Map<string, typeof credits>())].sort(([a], [b]) => a.localeCompare(b))
export default function Credits() {
  usePageTitle('Image credits and privacy')
  const [off, setOff] = useState(false)
  return (
    <div className="wrap grid gap-x-16 gap-y-16 pb-section pt-14 lg:grid-cols-12 lg:pt-20">
      <section className="lg:col-span-7">
        <h1 className="h2">Image credits</h1>
        <p className="muted mt-6 max-w-[56ch]">Photographs are placeholders from Unsplash, used under the Unsplash License until the studio’s own photography is ready. The room on the home page was modelled for AAKANKSHA, with textures and props from Poly Haven (CC0).</p>
        <ul className="mt-8 gap-x-10 sm:columns-2">
          {people.map(([by, list]) => <li key={by} className="break-inside-avoid py-1.5">{by} {list.map((c, i) => <a key={c.key} href={c.link} target="_blank" rel="noreferrer" aria-label={`Photograph ${i + 1} by ${by} on Unsplash`} className="small ml-1 inline-block min-w-6 py-1 text-center text-taupe-ink underline underline-offset-4">{i + 1}</a>)}</li>)}
        </ul>
      </section>
      <section className="lg:col-span-5">
        <h2 className="h2">Privacy</h2>
        <p className="muted mt-6">The enquiry form opens WhatsApp with what you typed. This website does not store it, and nothing is delivered until you press send there.</p>
        <p className="muted mt-4">{analyticsConfigured ? 'With your permission we count page visits and a few actions, such as opening a project. We never record your screen or store what you type.' : 'This website does not measure visits and sets no tracking cookies.'}</p>
        {analyticsConfigured && <button type="button" className="btn btn-line mt-6" onClick={() => { setConsent(false); setOff(true) }}>{off ? 'Counting is off from your next visit' : 'Do not count my visits'}</button>}
      </section>
    </div>
  )
}
