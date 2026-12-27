import { ContactLinks } from '../footer/Footer'
import { Picture } from '../ui/Picture'
import { Reveal } from '../ui/Reveal'
import { Tilt } from '../ui/Tilt'
import { ContactForm } from './ContactForm'
import { site } from '../../data/site'

export function ContactSection({ page }: { page?: boolean }) {
  const H = page ? 'h1' : 'h2'
  return (
    <section id="contact" aria-labelledby="contact-title" className={`wrap ${page ? 'pb-section pt-14 lg:pt-20' : 'py-section'}`}>
      <H id="contact-title" className={`${page ? 'display' : 'h2'} max-w-[15ch]`}>Let’s Create a Space Worth Remembering.</H>
      <div className="mt-12 grid gap-x-16 gap-y-14 lg:mt-20 lg:grid-cols-12">
        <div className="lg:order-2 lg:col-span-7"><ContactForm /></div>
        <div className="grid gap-8 sm:grid-cols-2 lg:order-1 lg:col-span-5 lg:block">
          <Reveal image><Tilt className="h-full"><Picture src="contact" alt="Sunlit window with a linen curtain and a low armchair" sizes="(min-width: 1024px) 36vw, 100vw" className="aspect-[4/5] lg:max-w-[420px]" position="50% 40%" priority={page} /></Tilt></Reveal>
          <div className="lg:mt-8">
            <p className="max-w-[36ch]">For homes, villas, flats, kitchens and shops in Jaipur and Bhilwara. Tell us about the space, or message directly on WhatsApp. A floor plan and a few photographs help us answer well.</p>
            <ContactLinks place="contact" className="mt-3" />
            {site.location && <p className="muted mt-3">{site.location}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
