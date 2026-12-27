import { Link, useLoaderData, useParams } from 'react-router-dom'
import { Picture } from '../components/ui/Picture'
import { articleBySlug, nearby, topics, type Part } from '../data/journal'
import { localPages } from '../data/jaipur'
import { whatsappUrl } from '../data/site'
import { track } from '../utils/analytics'
import { NotFound } from './NotFound'

export default function Article() {
  const { slug = '' } = useParams(), a = articleBySlug(slug), parts = useLoaderData() as Part[] | null
  if (!a || !parts) return <NotFound />
  const topic = topics.find((t) => t.id === a.topic)!, local = localPages.find((l) => l.topic === a.topic) ?? localPages[0]
  return (
    <article className="wrap grid gap-x-16 gap-y-10 pb-section pt-10 lg:grid-cols-12 lg:pt-14">
      <header className="lg:col-span-12">
        <nav aria-label="Breadcrumb" className="small"><Link to="/journal" className="link"><span>Journal</span></Link><Link to={`/journal#${topic.id}`} className="link ml-6"><span>{topic.name}</span></Link></nav>
        <h1 className="h2 mt-6 max-w-[20ch]">{a.title}</h1>
      </header>
      <div className="lg:order-2 lg:col-span-5"><Picture priority src={a.shot.src} alt={a.shot.alt} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[4/3] lg:sticky lg:top-8 lg:aspect-[4/5]" /></div>
      <div className="lg:col-span-7">
        <div className="prose-text max-w-[62ch]">
          {parts.map((p, i) => p.kind === 'h' ? <h2 key={i} className="h3">{p.text}</h2> : p.kind === 'q' ? <h2 key={i} className="h3">{p.text}</h2> : p.kind === 'list' ? <ul key={i}>{p.items.map((x) => <li key={x}>{x}</li>)}</ul> : <p key={i} className={i ? '' : 'lead'}>{p.text}</p>)}
        </div>
        <div className="mt-14 border-t rule pt-8">
          <p className="max-w-[44ch]">Working on this in your own home? Send a photograph and your question.</p>
          <a className="btn btn-solid mt-5" href={whatsappUrl(`Hello AAKANSHA, I read “${a.title}” and have a question.`)} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_clicked', { place: 'journal' })}>Ask on WhatsApp</a>
          <p><Link to={local.path} viewTransition className="link mt-3"><span>{local.label}</span></Link></p>
        </div>
        <nav aria-labelledby="more" className="mt-12"><h2 id="more" className="h3">Read next</h2>
          <ul className="mt-4 border-t rule">{nearby(slug).map((n) => <li key={n.slug} className="border-b rule"><Link to={`/journal/${n.slug}`} viewTransition className="navlink flex min-h-14 items-center"><span>{n.title}</span></Link></li>)}</ul>
        </nav>
      </div>
    </article>
  )
}
