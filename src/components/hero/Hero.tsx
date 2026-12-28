import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useInView, useReducedMotion } from '../../hooks'
import { track } from '../../utils/analytics'
import { Monogram } from '../ui/Monogram'

const SalonScene = lazy(() => import('../../scenes/hero/SalonScene'))

/** Live 3D is for larger screens with a mouse. Phones and tablets get the same room as traced stills: no WebGL at all. */
function canRender3D() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData || !matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches) return false
  try { return Boolean(document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })) } catch { return false }
}
class Guard extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onError() }
  render() { return this.state.failed ? null : this.props.children }
}
let introSeen = false

function Still({ name, className = '', priority }: { name: 'dusk' | 'day' | 'dayoff' | 'duskoff'; className?: string; priority?: boolean }) {
  const set = (shape: string, widths: number[]) => widths.map((w) => `/hero/${shape}-${name}-${w}.webp ${w}w`).join(', ')
  return (
    <picture className={`absolute inset-0 ${className}`}>
      <source media="(max-aspect-ratio: 1/1)" sizes="100vw" srcSet={set('port', [540, 1080])} />
      <img src={`/hero/land-${name}-1200.webp`} srcSet={set('land', [1200, 2000])} sizes="100vw" width={2000} height={1125} alt={priority ? 'A long salon with a fluted walnut wall, arched windows, a curved sofa and a marble floor' : ''}
        fetchPriority={priority ? 'high' : 'auto'} decoding={priority ? 'sync' : 'async'} className="hero-still h-full w-full object-cover" />
    </picture>
  )
}

export function Hero() {
  const still = useReducedMotion()
  const [ref, active] = useInView<HTMLElement>()
  const [skip] = useState(() => introSeen || still)
  const [day, setDay] = useState(skip)
  const [settled, setSettled] = useState(skip)
  const [lamps, setLamps] = useState(true)
  const [load3D, setLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [material, setMaterial] = useState('')

  useEffect(() => {
    if (still || !canRender3D()) return
    const id = window.setTimeout(() => setLoad(true), 60)
    return () => clearTimeout(id)
  }, [still])
  // Evening first, then daylight: at once on phones, or when the live room is ready (never later than 2.4 s).
  useEffect(() => {
    if (skip || introSeen) return
    const id = window.setTimeout(() => { setDay(true); introSeen = true }, ready ? 350 : load3D ? 2400 : 1250)
    return () => clearTimeout(id)
  }, [skip, ready, load3D])
  useEffect(() => { if (!day || settled) return; const id = window.setTimeout(() => setSettled(true), 1700); return () => clearTimeout(id) }, [day, settled])

  const live = ready && !failed
  const choose = (d: boolean) => { setDay(d); track('hero_light_changed', { light: d ? 'day' : 'evening' }) }
  return (
    <section ref={ref} aria-labelledby="hero-title" className="on-dark relative isolate flex h-svh min-h-[600px] flex-col overflow-hidden bg-night text-ivory">
      <div className="absolute inset-0 -z-10">
        <Still name="dusk" priority />
        <Still name="day" className={`transition-opacity duration-[1600ms] ease-in-out ${day ? 'opacity-100' : 'opacity-0'}`} />
        {!live && settled && !lamps && <Still name={day ? 'dayoff' : 'duskoff'} />}
        {load3D && !failed && (
          <div className={`absolute inset-0 transition-opacity duration-500 ${live ? 'opacity-100' : 'opacity-0'}`} aria-hidden>
            <Guard onError={() => setFailed(true)}>
              <Suspense fallback={null}>
                <SalonScene day={day} lamps={lamps} active={active} onReady={() => setReady(true)} onLost={() => setFailed(true)} onLamps={() => setLamps((l) => !l)} onMaterial={setMaterial} />
              </Suspense>
            </Guard>
          </div>
        )}
        <div className="hero-shade pointer-events-none absolute inset-0" />
        {!skip && <div className="hero-night pointer-events-none absolute inset-0 grid place-items-center bg-night"><Monogram animate className="hero-mark h-24 w-auto md:h-32" /></div>}
      </div>

      <div className={`wrap pointer-events-none flex flex-1 flex-col justify-end pb-6 pt-24 md:pb-10 ${skip ? '' : 'hero-copy'}`}>
        <div className="hero-text">
          <h1 id="hero-title" className="display hero-title max-w-[5.2em]">Spaces Beyond Imagination.</h1>
          <p className="lead mt-5 max-w-[34ch] md:mt-7">Where timeless architecture meets the art of exceptional living.</p>
          <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-x-8 gap-y-1 md:mt-9">
            <Link to="/projects" viewTransition className="btn btn-solid">Explore Our Work</Link>
            <Link to="/studio" viewTransition className="link"><span>Discover Our Philosophy</span></Link>
          </div>
        </div>
        <div className="small mt-6 flex items-center justify-between gap-6 max-md:mb-14 md:mt-12 md:pr-16">
          <a href="#intro" className="pointer-events-auto flex min-h-12 items-center gap-3"><span className="scroll-cue" aria-hidden />Scroll</a>
          <p className="ml-auto hidden lg:block" aria-hidden>{material}</p>
          <div role="group" aria-label="Light in the room" className="pointer-events-auto flex">
            {[['Evening', false], ['Day', true]].map(([label, d]) => (
              <button key={String(label)} type="button" aria-pressed={day === d} onClick={() => choose(d as boolean)} className="navlink min-h-12 px-3 opacity-80 aria-pressed:opacity-100"><span className={day === d ? '!bg-[size:100%_1px]' : ''}>{label}</span></button>
            ))}
            <button type="button" aria-pressed={lamps} onClick={() => setLamps(!lamps)} className="min-h-12 pl-3">{lamps ? 'Lamps on' : 'Lamps off'}</button>
          </div>
        </div>
      </div>
    </section>
  )
}
