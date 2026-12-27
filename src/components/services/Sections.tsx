import { useState } from 'react'
import { Link } from 'react-router-dom'
import { materials, principles, process, services, testimonials } from '../../data/content'
import { track } from '../../utils/analytics'
import { Picture } from '../ui/Picture'
import { Fold, Reveal } from '../ui/Reveal'
import { Tilt } from '../ui/Tilt'

export function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="on-dark bg-night text-ivory">
      <div className="grid lg:grid-cols-12">
        <Reveal image className="lg:col-span-5"><Tilt className="h-full"><Picture src="philosophy" alt="Pale stone stair rising between white walls towards the light" sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[4/5] h-full w-full lg:aspect-auto" /></Tilt></Reveal>
        <div className="px-gutter py-section lg:col-span-7 lg:pl-[7vw]">
          <h2 id="philosophy-title" className="h2 max-w-[12ch]">Every Detail Has a Purpose.</h2>
          <dl className="mt-14 grid max-w-3xl gap-x-12 gap-y-10 sm:grid-cols-2">
            {principles.map((p) => <div key={p.name}><dt className="h3">{p.name}</dt><dd className="muted mt-2 max-w-[38ch]">{p.text}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}

export function ServiceIndex() {
  const [i, set] = useState(0)
  return (
    <section aria-labelledby="services-title" className="wrap py-section">
      <h2 id="services-title" className="h2 max-w-[8em]">From one room to the whole building</h2>
      <div className="mt-12 grid gap-x-16 lg:mt-16 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {services.map((s, n) => (
            <li key={s.id} className="border-b rule first:border-t">
              <Link to={`/services#${s.id}`} viewTransition onPointerEnter={() => set(n)} onFocus={() => set(n)} onClick={() => track('service_opened', { service: s.id })}
                className="group flex items-center gap-5 py-4 lg:py-5">
                <Picture src={s.src} alt="" sizes="72px" className="size-[72px] shrink-0 lg:hidden" />
                <span className="lg:flex lg:w-full lg:items-baseline lg:justify-between lg:gap-8">
                  <span className="h3 block transition-transform duration-300 ease-out lg:group-hover:translate-x-2">{s.name}</span>
                  <span className="small muted mt-1 block lg:mt-0 lg:text-right">{s.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="panels relative hidden aspect-[4/5] self-start lg:sticky lg:top-8 lg:col-span-5 lg:block" aria-hidden>
          {services.map((s, n) => <Picture key={s.id} src={s.src} alt="" sizes="38vw" className={`panel absolute inset-0 ${n === i ? 'is-front' : n < i ? 'is-past' : ''}`} />)}
        </div>
      </div>
    </section>
  )
}

const slots = ['md:col-span-5 md:row-span-2', 'md:col-span-4', 'md:col-span-3', 'md:col-span-3', 'md:col-span-4', 'md:col-span-7', 'md:col-span-5']
export function Materials() {
  return (
    <section aria-labelledby="materials-title" className="bg-champagne py-section">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 id="materials-title" className="h2 md:col-span-7">Materials you will want to touch</h2>
          <p className="lead muted max-w-[40ch] md:col-span-5 md:self-end">Seven we return to. Each is chosen for how it ages, not only how it arrives.</p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-16 md:auto-rows-[280px] md:grid-cols-12 md:gap-5 lg:auto-rows-[340px]"
          onPointerMove={(e) => {
            const el = e.pointerType === 'mouse' && (e.target as HTMLElement).closest<HTMLElement>('.material')
            if (el) { el.style.setProperty('--x', `${e.nativeEvent.offsetX}px`); el.style.setProperty('--y', `${e.nativeEvent.offsetY}px`) }
          }}>
          {materials.map((m, n) => (
            <Fold key={m.id} order={n % 3} className={`flex flex-col ${n ? '' : 'col-span-2'} ${slots[n]}`}>
              <Tilt className="fold-plane min-h-0 flex-1"><div className="material relative h-full"><Picture src={m.src} alt={`Close view of ${m.name.toLowerCase()}`} sizes="(min-width: 768px) 42vw, 100vw" className={`${n ? 'aspect-square' : 'aspect-[3/2]'} h-full w-full md:aspect-auto`} /></div></Tilt>
              <h3 className="mt-3 font-display text-[22px] leading-tight">{m.name}</h3>
              <p className="small muted">{m.text}</p>
            </Fold>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section aria-labelledby="process-title" className="wrap py-section">
      <h2 id="process-title" className="h2 max-w-[16ch]">Six steps, and you always know which one you are in</h2>
      <ol className="mt-14 grid border-l rule lg:mt-20 lg:grid-cols-6 lg:border-l-0 lg:border-t">
        {process.map((p, n) => (
          <Fold key={p.name} order={n} className="relative pb-10 pl-8 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-10">
            <span aria-hidden className="absolute -left-px top-2 h-6 w-px bg-espresso lg:left-0 lg:-top-px lg:h-px lg:w-10" />
            <div className="fold-plane"><h3 className="h3"><span className="sr-only">Step {n + 1}: </span>{p.name}</h3>
            <p className="muted mt-2 max-w-[42ch] text-[15px] lg:mt-3">{p.text}</p></div>
          </Fold>
        ))}
      </ol>
    </section>
  )
}

export function Testimonials() {
  const [i, set] = useState(0)
  const t = testimonials[i]
  return (
    <section aria-labelledby="words-title" className="bg-champagne py-section">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="words-title" className="h3">In our clients’ words</h2>
          <p className="small muted mt-3 max-w-[34ch]">Sample layout. These lines are placeholders, not reviews, until real clients agree to be quoted.</p>
        </div>
        <div className="lg:col-span-8">
          <figure aria-live="polite" className="min-h-[13em] sm:min-h-[11em]">
            <blockquote key={t.by} className="page-turn font-display text-[clamp(28px,3.3vw,46px)] leading-[1.16]">{t.quote}</blockquote>
            <figcaption className="muted mt-6">{t.by}</figcaption>
          </figure>
          <div className="mt-6 flex gap-2" role="group" aria-label="Choose a testimonial">
            {testimonials.map((x, n) => <button key={x.by} type="button" aria-pressed={n === i} aria-label={`Testimonial ${n + 1} of ${testimonials.length}`} onClick={() => set(n)} className="group grid h-12 w-14 place-items-center"><span className="block h-px w-full bg-taupe group-aria-pressed:h-[3px] group-aria-pressed:bg-espresso" /></button>)}
          </div>
        </div>
      </div>
    </section>
  )
}
