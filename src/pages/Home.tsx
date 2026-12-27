import { Kitchen } from '../components/services/Kitchen'
import { Link } from 'react-router-dom'
import { Hero } from '../components/hero/Hero'
import { ProjectCard } from '../components/portfolio/ProjectCard'
import { SignatureSpaces } from '../components/portfolio/SignatureSpaces'
import { Materials, Philosophy, Process, ServiceIndex } from '../components/services/Sections'
import { ContactSection } from '../components/contact/ContactSection'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { Tilt } from '../components/ui/Tilt'
import { projects } from '../data/projects'
import { Sun } from '../components/services/Sun'
import { Founder } from '../components/services/Founder'

export default function Home() {
  const [a, b, c, d, e, f] = projects
  return (
    <>
      <Hero />
      <section id="intro" aria-labelledby="intro-title" className="wrap grid gap-x-10 gap-y-12 py-section lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-6">
          <h2 id="intro-title" className="h2 max-w-[7em]">An Expression of Timeless Living.</h2>
          <Reveal className="mt-8 max-w-[44ch] lg:mt-12">
            <p className="lead">AAKANSHA is an interior design studio for flats, villas, kitchens and shops in Jaipur and Bhilwara.</p>
            <p className="muted mt-5">We start with a floor plan and a tape measure, and ask where the sun comes in. Then we ask what annoys you about the house you live in now. That second answer usually decides more of the design than any reference picture.</p>
            <Link to="/studio" viewTransition className="link mt-4"><span>About the studio</span></Link>
          </Reveal>
          <Reveal image className="mt-12 hidden w-[58%] lg:mt-auto lg:block lg:pt-16"><Tilt className="h-full"><Picture src="intro-detail" alt="Curved limestone steps around a rounded wall" sizes="26vw" className="aspect-[5/4]" position="50% 70%" /></Tilt></Reveal>
        </div>
        <Reveal image className="lg:col-span-6 lg:-mr-gutter"><Tilt className="h-full"><Picture src="intro" alt="Daylight falling through a tall arched opening onto a dark floor" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5]" /></Tilt></Reveal>
      </section>

      <section aria-labelledby="projects-title" className="wrap pb-section">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t rule pt-10">
          <h2 id="projects-title" className="h2">Selected projects</h2>
          <Link to="/projects" viewTransition className="link"><span>View all projects</span></Link>
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-12 lg:mt-16 lg:gap-y-28">
          <ProjectCard project={b} className="md:col-span-8" ratio="aspect-[3/2]" sizes="(min-width: 768px) 62vw, 100vw" />
          <ProjectCard project={a} className="md:col-span-4 md:mt-32" ratio="aspect-[4/5]" sizes="(min-width: 768px) 30vw, 100vw" />
          <ProjectCard project={e} className="md:col-span-5" ratio="aspect-[4/5]" sizes="(min-width: 768px) 38vw, 100vw" />
          <ProjectCard project={c} className="md:col-span-7 md:mt-24" ratio="aspect-[16/10]" sizes="(min-width: 768px) 54vw, 100vw" />
          <ProjectCard project={d} className="md:col-span-7 md:col-start-1" ratio="aspect-[3/2]" sizes="(min-width: 768px) 54vw, 100vw" />
          <ProjectCard project={f} className="md:col-span-5 md:-mt-16" ratio="aspect-[4/5]" sizes="(min-width: 768px) 38vw, 100vw" />
        </div>
      </section>
      <SignatureSpaces />
      <Philosophy />
      <ServiceIndex />
      <Kitchen />
      <Materials />
      <Process />
      <Sun />
      <Founder />
      <ContactSection />
    </>
  )
}
