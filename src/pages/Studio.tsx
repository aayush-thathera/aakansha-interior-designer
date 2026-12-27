import { track } from '../utils/analytics'
import { whatsappUrl } from '../data/site'
import { Founder } from '../components/services/Founder'
import { Materials, Philosophy, Process } from '../components/services/Sections'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { Tilt } from '../components/ui/Tilt'
import { usePageTitle } from '../hooks'

export default function Studio() {
  usePageTitle('Studio', 'The philosophy, materials and process behind AAKANKSHA, a studio for interior architecture and design.')
  return (
    <>
      <section className="wrap grid gap-x-10 gap-y-10 pb-section pt-14 lg:grid-cols-12 lg:pt-20">
        <h1 className="display lg:col-span-8 lg:row-start-1 lg:self-end">A studio for rooms that last</h1>
        <Picture priority src="studio" alt="Spiral stone stair seen from above, lit along its edge" sizes="(min-width: 1024px) 34vw, 100vw" className="aspect-[4/5] lg:col-span-4 lg:row-span-2" />
        <div className="max-w-[52ch] lg:col-span-6 lg:self-end">
          <p className="lead">We design interiors the way buildings are designed: structure first, surface last.</p>
          <p className="muted mt-5">Styles come and go, but some things keep working: good proportion, morning light, a door that closes softly. We build each project on those, and let your life provide the character.</p>
        </div>
      </section>
      <Philosophy />
      <Founder full />
      <section className="wrap grid items-center gap-x-16 gap-y-10 pb-section lg:grid-cols-12">
        <Reveal image className="lg:order-2 lg:col-span-6"><Tilt className="h-full"><Picture src="about" alt="Vaulted stone ceiling with repeating arches in warm light" sizes="(min-width: 1024px) 48vw, 100vw" className="aspect-[4/5] sm:aspect-square" /></Tilt></Reveal>
        <div className="max-w-[46ch] lg:col-span-6">
          <h2 className="h2">A personal way of working</h2>
          <p className="muted mt-6">We ask about routines before we ask about colours. Where do you drink your first coffee? Who cooks? What do you hide when guests arrive? The answers draw most of the plan.</p>
          <p className="muted mt-4">You see drawings, samples and costs together, so each decision is made once and made well.</p>
        </div>
      </section>
      <Materials />
      <Process />
      <Closing />
    </>
  )
}
export function Closing() {
  return (
    <section className="bg-champagne">
      <div className="wrap flex flex-wrap items-end justify-between gap-10 py-section">
        <h2 className="h2 max-w-[14ch]">Tell us about the space you have in mind</h2>
        <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn btn-solid" onClick={() => track('whatsapp_clicked', { place: 'closing' })}>Talk on WhatsApp</a>
      </div>
    </section>
  )
}
