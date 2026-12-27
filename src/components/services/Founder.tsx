import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import { Monogram } from '../ui/Monogram'
import { Tilt } from '../ui/Tilt'

/** Portrait and biography stay visible placeholders until they are filled in src/data/site.ts. */
export function Founder({ full }: { full?: boolean }) {
  const f = site.founder
  return (
    <section aria-labelledby="founder-title" className={full ? 'wrap py-section' : 'wrap pb-section'}>
      <div className={`grid items-center gap-x-16 gap-y-10 md:grid-cols-12 ${full ? '' : 'border-t rule pt-16'}`}>
        <div className="md:col-span-5">
          {f.portrait ? <img src={f.portrait} alt={`Portrait of ${f.name}`} loading="lazy" className="aspect-[4/5] w-full object-cover" /> : (
            <Tilt><div className="on-dark flex aspect-[4/5] flex-col items-center justify-center bg-night text-ivory">
              <Monogram className="h-28 w-auto" /><p className="small muted mt-10">Portrait to be added</p>
            </div></Tilt>
          )}
        </div>
        <div className="md:col-span-7">
          <h2 id="founder-title" className="h2">About {f.name}</h2>
          <p className="lead mt-6 max-w-[42ch]">Every project is guided personally, from the first conversation to the last lamp being switched on.</p>
          <p className="muted mt-5 max-w-[52ch]">{f.biography || 'Aakanksha’s own introduction will appear here: the path into design, a way of working, and what makes a room feel right.'}</p>
          {!full && <Link to="/studio" viewTransition className="link mt-4"><span>Meet the studio</span></Link>}
        </div>
      </div>
    </section>
  )
}
