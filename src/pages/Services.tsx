import { Kitchen } from '../components/services/Kitchen'
import { track } from '../utils/analytics'
import { whatsappUrl } from '../data/site'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { Tilt } from '../components/ui/Tilt'
import { Process } from '../components/services/Sections'
import { services } from '../data/content'
import { usePageTitle } from '../hooks'
import { Closing } from './Studio'

export default function Services() {
  usePageTitle('Services', 'Residential, villa and apartment interiors, space planning, bespoke furniture, kitchens, commercial interiors, turnkey delivery and consultation.')
  return (
    <>
      <section className="wrap pt-14 lg:pt-20">
        <h1 className="display">Services</h1>
        <p className="lead mt-6 max-w-[46ch]">Take the whole journey with us, or only the part you need.</p>
        <nav aria-label="Services on this page" className="mt-10 border-y rule py-3 lg:mt-14">
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">{services.map((s) => <li key={s.id}><a href={`#${s.id}`} className="navlink flex min-h-12 items-center"><span>{s.name}</span></a></li>)}</ul>
        </nav>
      </section>
      <div className="wrap py-section">
        {services.map((s, n) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="grid items-center gap-x-10 gap-y-7 border-b rule py-12 first:pt-0 last:border-0 md:grid-cols-12 lg:py-20">
            <Reveal image className={n % 3 === 1 ? 'md:order-2 md:col-span-7' : n % 3 === 2 ? 'md:col-span-5' : 'md:col-span-6'}>
              <Tilt className="h-full"><Picture src={s.src} alt={s.alt} sizes="(min-width: 768px) 55vw, 100vw" className={n % 3 === 2 ? 'aspect-[4/5]' : 'aspect-[4/3]'} /></Tilt>
            </Reveal>
            <div className={`${n % 3 === 1 ? 'md:col-span-5 md:pr-8' : n % 3 === 2 ? 'md:col-span-6 md:col-start-7' : 'md:col-span-5 md:col-start-8'}`}>
              <h2 id={`${s.id}-t`} className="h2 !text-[clamp(34px,3.6vw,52px)]">{s.name}</h2>
              <p className="lead mt-4">{s.short}</p>
              <p className="muted mt-4 max-w-[50ch]">{s.text}</p>
              <ul className="mt-6">{s.includes.map((x) => <li key={x} className="border-t rule py-2.5">{x}</li>)}</ul>
              <a href={whatsappUrl(`Hello AAKANKSHA, I would like to ask about ${s.name.toLowerCase()}.`)} target="_blank" rel="noreferrer" className="link mt-3" onClick={() => track('whatsapp_clicked', { place: 'services' })}><span>Ask about {s.name.toLowerCase()}</span></a>
            </div>
          </section>
        ))}
      </div>
      <Kitchen />
      <Process />
      <Closing />
    </>
  )
}
