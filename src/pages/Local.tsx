import { Link, useLocation } from 'react-router-dom'
import { Kitchen } from '../components/services/Kitchen'
import { Sun } from '../components/services/Sun'
import { Picture } from '../components/ui/Picture'
import { Tilt } from '../components/ui/Tilt'
import { ProjectCard } from '../components/portfolio/ProjectCard'
import { projects } from '../data/projects'
import { articlesIn } from '../data/journal'
import { localPages } from '../data/jaipur'
import { whatsappUrl } from '../data/site'
import { track } from '../utils/analytics'
import { NotFound } from './NotFound'
import { Closing } from './Studio'

export default function Local() {
  const { pathname } = useLocation(), l = localPages.find((x) => x.path === pathname.replace(/\/$/, ''))
  if (!l) return <NotFound />
  const work = projects.filter((p) => l.work?.includes(p.slug)).sort((a, b) => l.work!.indexOf(a.slug) - l.work!.indexOf(b.slug))
  // Same subject or same city first, so the list stays short and useful; the footer links to every page.
  const near = (x: typeof l) => Number(x.topic === l.topic) + Number(x.city === l.city)
  const others = localPages.filter((x) => x !== l).sort((a, b) => near(b) - near(a)).slice(0, 8)
  return (
    <>
      <section className="wrap grid items-end gap-x-16 gap-y-10 pb-section pt-14 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-7">
          <h1 className="display">{l.h1}</h1>
          <p className="lead mt-6 max-w-[42ch]">{l.lead}</p>
          <a className="btn btn-solid mt-8" href={whatsappUrl(`Hello AAKANSHA, I would like to ask about ${l.ask}.`)} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_clicked', { place: l.path })}>Ask on WhatsApp</a>
        </div>
        <Tilt className="lg:col-span-5"><Picture priority src={l.image.src} alt={l.image.alt} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" /></Tilt>
      </section>
      {l.path.includes('kitchen') ? <Kitchen /> : /^\/interior-designer|villa/.test(l.path) && <Sun city={l.city} />}
      {work.length > 0 && (
        <section aria-labelledby="work-title" className="wrap pt-section first:pt-0">
          <h2 id="work-title" className="h2">Designs by Aakansha</h2>
          <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-14">{work.map((p) => <ProjectCard key={p.slug} project={p} ratio="aspect-[4/3]" sizes="(min-width: 768px) 46vw, 100vw" />)}</div>
        </section>
      )}
      <div className="wrap py-section">
        {l.parts.map((s) => (
          <section key={s.h} className="grid gap-x-16 gap-y-5 border-t rule py-10 lg:grid-cols-12 lg:py-14">
            <h2 className="h3 lg:col-span-4">{s.h}</h2>
            <div className="prose-text max-w-[64ch] lg:col-span-8">{s.p.map((x) => <p key={x}>{x}</p>)}{s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}</div>
          </section>
        ))}
        <section className="grid gap-x-16 gap-y-5 border-t rule py-10 lg:grid-cols-12 lg:py-14">
          <h2 className="h3 lg:col-span-4">Common questions</h2>
          <dl className="max-w-[64ch] lg:col-span-8">{l.faq.map(([q, a]) => <div key={q} className="mb-8 last:mb-0"><dt className="font-medium">{q}</dt><dd className="muted mt-2">{a}</dd></div>)}</dl>
        </section>
        <section className="grid gap-x-16 gap-y-5 border-y rule py-10 lg:grid-cols-12 lg:py-14">
          <h2 className="h3 lg:col-span-4">Useful reading</h2>
          <ul className="lg:col-span-8">
            {articlesIn(l.topic).slice(0, 6).map((a) => <li key={a.slug}><Link to={`/journal/${a.slug}`} viewTransition className="navlink flex min-h-12 items-center"><span>{a.title}</span></Link></li>)}
            {others.map((x) => <li key={x.path}><Link to={x.path} viewTransition className="navlink flex min-h-12 items-center"><span>{x.label}</span></Link></li>)}
          </ul>
        </section>
      </div>
      <Closing />
    </>
  )
}
