import { useState } from 'react'
import { whatsappUrl } from '../../data/site'
import { track } from '../../utils/analytics'
import { Reveal } from '../ui/Reveal'

type Unit = 'tall' | 'back' | 'right' | 'left' | 'front' | 'island'
const layouts: { name: string; ask: string; text: string; units: Unit[]; turn: number }[] = [
  { name: 'Straight', ask: 'a straight', text: 'Everything along one wall. Right for studios and open rooms where the floor should stay free.', units: ['tall', 'back'], turn: -34 },
  { name: 'L-shaped', ask: 'an L-shaped', text: 'Two walls and one easy corner. Leaves room for a table, and suits most apartments.', units: ['tall', 'back', 'right'], turn: -40 },
  { name: 'U-shaped', ask: 'a U-shaped', text: 'Three sides within reach. The most counter and storage, for people who cook every day.', units: ['tall', 'back', 'right', 'left'], turn: -36 },
  { name: 'Parallel', ask: 'a parallel', text: 'Two runs facing each other. Short steps between hob and sink, even in a narrow room.', units: ['tall', 'back', 'front'], turn: -44 },
  { name: 'Island', ask: 'an island', text: 'A wall of storage and a table-height centre. For cooking with company around you.', units: ['tall', 'back', 'island'], turn: -38 },
]
/** Plan position in centimetres: x, y, width, depth, height, in a room of 360 by 300. */
const plan: Record<Unit, [number, number, number, number, number]> = {
  tall: [0, 0, 62, 62, 200], back: [62, 0, 298, 60, 88], right: [300, 60, 60, 220, 88], left: [0, 100, 60, 180, 88], front: [40, 215, 280, 60, 88], island: [90, 150, 190, 85, 92],
}
const cm = (n: number) => `calc(${n} * var(--cm))`

export function Kitchen() {
  const [i, set] = useState(1)
  const l = layouts[i]
  return (
    <section id="modular-kitchen" aria-labelledby="kitchen-title" className="on-dark overflow-hidden bg-night py-section text-ivory">
      <div className="wrap grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="kitchen-title" className="h2 max-w-[9em]">Modular kitchens, planned around the cook</h2>
          <p className="muted mt-6 max-w-[44ch]">Choose a layout and the room rearranges itself. We fit it to your walls, your appliances and the way you cook.</p>
          <div role="group" aria-label="Kitchen layout" className="mt-8 flex flex-wrap gap-x-7">
            {layouts.map((x, n) => <button key={x.name} type="button" aria-pressed={n === i} onClick={() => { set(n); track('space_explored', { space: `kitchen ${x.name}` }) }} className="layout-choice min-h-12">{x.name}</button>)}
          </div>
          <p aria-live="polite" className="mt-6 min-h-[5em] max-w-[42ch]">{l.text}</p>
          <a className="btn btn-solid mt-4" href={whatsappUrl(`Hello AAKANKSHA, I would like to ask about ${l.ask} modular kitchen.`)} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_clicked', { place: 'kitchen' })}>Ask on WhatsApp</a>
        </div>
        <Reveal className="lg:col-span-7">
          <div className="kitchen" role="img" aria-label={`Three-dimensional plan of ${l.ask} kitchen`}>
            <div className="kitchen-room" style={{ transform: `translate(-50%, -50%) rotateX(58deg) rotateZ(${l.turn}deg)` }}>
              <i className="wall-back" /><i className="wall-side" />
              {(Object.keys(plan) as Unit[]).map((u) => {
                const [x, y, w, d, h] = plan[u]
                return (
                  <div key={u} className={`unit unit-${u}`} data-on={l.units.includes(u) || undefined} style={{ left: cm(x), top: cm(y), width: cm(w), height: cm(d) }}>
                    <i className="unit-front" style={{ height: cm(h) }} />
                    <i className="unit-side" style={{ width: cm(h) }} />
                    <i className="unit-top" style={{ transform: `translateZ(${cm(h)})` }} />
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
