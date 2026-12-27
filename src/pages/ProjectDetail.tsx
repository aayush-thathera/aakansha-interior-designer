import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Picture } from '../components/ui/Picture'
import { Reveal } from '../components/ui/Reveal'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks'
import { track } from '../utils/analytics'
import { NotFound } from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  const p = projects[i]
  usePageTitle(p ? `${p.title}, ${p.category}` : 'Project not found', p?.overview)
  const box = useRef<HTMLDialogElement>(null)
  const [shot, setShot] = useState(0)
  useEffect(() => { if (slug) track('project_viewed', { project: slug }) }, [slug])
  if (!p) return <NotFound />
  const next = projects[(i + 1) % projects.length]
  const shots = [p.cover, p.wide, ...p.gallery]
  const open = (n: number) => { setShot(n); box.current?.showModal(); track('project_gallery_opened', { project: p.slug }) }
  const step = (d: number) => setShot((s) => (s + d + shots.length) % shots.length)
  return (
    <article>
      <header className="wrap grid gap-x-10 gap-y-8 pt-12 lg:grid-cols-12 lg:pt-16">
        <div className="lg:col-span-8"><h1 className="display">{p.title}</h1><p className="lead mt-5 max-w-[40ch]">{p.line}</p></div>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-4 self-end lg:col-span-4">
          {[['Type', p.type], ['Collection', p.category], ['Location', 'To be added'], ['Status', 'Sample project']].map(([k, v]) => <div key={k}><dt className="small muted">{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </header>
      <div className="wrap mt-10 lg:mt-14">
        <Picture {...p.cover} priority sizes="(min-width: 1440px) 1312px, 100vw" className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[2/1]" style={{ viewTransitionName: 'project' }} position="50% 60%" />
      </div>
      <section className="wrap grid gap-x-10 gap-y-12 py-section lg:grid-cols-12">
        <div className="lg:col-span-6"><h2 className="h2">Overview</h2><p className="lead mt-6 max-w-[48ch]">{p.overview}</p></div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-4"><h2 className="h3">The concept</h2><p className="muted mt-4 max-w-[48ch]">{p.concept}</p></div>
      </section>
      <button type="button" onClick={() => open(1)} aria-label={`Enlarge: ${p.wide.alt}`} className="zoom block w-full"><Reveal image><Picture {...p.wide} sizes="100vw" className="aspect-[4/3] w-full md:aspect-[21/10]" /></Reveal></button>
      <section aria-labelledby="mat" className="wrap grid gap-x-10 gap-y-8 py-section lg:grid-cols-12">
        <h2 id="mat" className="h2 lg:col-span-5">Materials and finishes</h2>
        <dl className="lg:col-span-7">{p.materials.map((m) => <div key={m.name} className="flex flex-wrap justify-between gap-x-8 border-b rule py-5 first:border-t"><dt className="h3">{m.name}</dt><dd className="muted self-end">{m.use}</dd></div>)}</dl>
      </section>
      <section aria-label="Gallery" className="wrap grid items-start gap-x-10 gap-y-10 pb-section md:grid-cols-12">
        {p.gallery.map((g, n) => (
          <button key={g.src} type="button" onClick={() => open(n + 2)} aria-label={`Enlarge: ${g.alt}`} className={`zoom block w-full ${n ? 'md:col-span-5 md:mt-32' : 'md:col-span-7'}`}>
            <Reveal image><Picture {...g} sizes="(min-width: 768px) 55vw, 100vw" className="aspect-[4/5]" /></Reveal>
          </button>
        ))}
        <p className="small muted md:col-span-12">Sample project. Photographs are licensed placeholders and do not show work by the studio.</p>
      </section>
      <Link to={`/projects/${next.slug}`} viewTransition className="block bg-champagne">
        <span className="wrap block py-section"><span className="muted block">Next project</span><span className="h2 mt-3 block font-display">{next.title}</span></span>
      </Link>
      <dialog ref={box} aria-label="Photograph viewer" className="menu on-dark m-0 h-dvh max-h-none w-full max-w-none bg-night text-ivory"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-gutter py-3"><p className="small" aria-live="polite">Photograph {shot + 1} of {shots.length}</p>
            <button type="button" aria-label="Close viewer" className="-mr-3 grid size-12 place-items-center" onClick={() => box.current?.close()}><X size={24} strokeWidth={1.4} /></button></div>
          <div className="min-h-0 flex-1 px-gutter"><Picture key={shot} {...shots[shot]} sizes="100vw" className="h-full !bg-transparent" imgClass="!object-contain" style={{ backgroundColor: 'transparent' }} /></div>
          <div className="flex justify-center gap-4 py-3">
            <button type="button" aria-label="Previous photograph" className="grid size-12 place-items-center" onClick={() => step(-1)}><ChevronLeft strokeWidth={1.4} /></button>
            <button type="button" aria-label="Next photograph" className="grid size-12 place-items-center" onClick={() => step(1)}><ChevronRight strokeWidth={1.4} /></button>
          </div>
        </div>
      </dialog>
    </article>
  )
}
