import { useState } from 'react'
import { Link } from 'react-router-dom'
import { track } from '../../utils/analytics'
import { Reveal } from '../ui/Reveal'

/** What the sun does in a Jaipur room (about 27° north), and what to do about it. */
const sides = [
  { id: 'north', name: 'North', when: 'Hardly any direct sun', text: 'The light stays even all day, so colours look the same at ten and at four. Good for a study or a kitchen counter. In January it feels cold: use warm white walls and a rug.', read: ['/journal/north-facing-living-room-light', 'More on north-facing rooms'] },
  { id: 'east', name: 'East', when: 'Sun until about eleven', text: 'Pleasant in the morning and cool by evening. Put the breakfast table or the pooja here. In a bedroom, hang a lined curtain, or June will wake you before six.', read: [] },
  { id: 'south', name: 'South', when: 'Deep winter sun, short summer sun', text: 'The easiest side to live with. The summer sun is high, so a shade of about two feet over the window stops most of it. In winter the low sun reaches the sofa.', read: [] },
  { id: 'west', name: 'West', when: 'Hot from two until sunset', text: 'The hard one. From April the wall itself heats up and gives that heat back at night. Shade the window from outside, keep the bed off this wall and avoid dark curtains.', read: ['/journal/west-facing-living-room-heat', 'Keeping a west-facing room cool'] },
]

export function Sun({ city = 'Jaipur' }: { city?: string }) {
  const [i, set] = useState(3)
  const s = sides[i]
  return (
    <section aria-labelledby="sun-title" className="overflow-hidden bg-champagne py-section">
      <div className="wrap grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="kitchen sun" data-side={s.id} role="img" aria-label={`A room with a ${s.id}-facing window. ${s.when}.`}>
            <div className="kitchen-room">
              <i className="wall-back"><i className="sun-window" /></i><i className="wall-side" />
              <i className="sun-floor"><i className="sun-patch" /></i>
              <div className="unit sofa sofa-back" data-on><i className="unit-front" /><i className="unit-side" /><i className="unit-top" /></div>
              <div className="unit sofa" data-on><i className="unit-front" /><i className="unit-side" /><i className="unit-top" /></div>
            </div>
          </div>
        </Reveal>
        <div className="lg:col-span-5">
          <h2 id="sun-title" className="h2 max-w-[9em]">Which way does your window face?</h2>
          <p className="muted mt-6 max-w-[42ch]">In {city} this matters more than the paint colour. Stand at the window, check the compass on your phone, then choose.</p>
          <div role="group" aria-label="Direction the window faces" className="mt-7 flex flex-wrap gap-x-7">
            {sides.map((x, n) => <button key={x.id} type="button" aria-pressed={n === i} onClick={() => { set(n); track('space_explored', { space: `sun ${x.id}` }) }} className="layout-choice layout-choice-light min-h-12">{x.name}</button>)}
          </div>
          <div aria-live="polite" className="mt-6 min-h-[11em] max-w-[44ch]">
            <p className="h3">{s.when}</p><p className="mt-3">{s.text}</p>
            {s.read[0] && <Link to={s.read[0]} viewTransition className="link mt-2"><span>{s.read[1]}</span></Link>}
          </div>
        </div>
      </div>
    </section>
  )
}
