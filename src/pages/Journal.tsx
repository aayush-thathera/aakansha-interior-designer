import { Link } from 'react-router-dom'
import { articles, articlesIn, topics } from '../data/journal'

export default function Journal() {
  return (
    <section className="wrap pb-section pt-14 lg:pt-20">
      <h1 className="display max-w-[11ch]">Ideas for Indian homes</h1>
      <p className="lead mt-6 max-w-[46ch]">{articles.length} short guides. Each answers one question about a room, a material or a decision.</p>
      <div className="mt-12 border-t rule lg:mt-16">
        {topics.map((t, n) => (
          <details key={t.id} id={t.id} open={n === 0} className="topic border-b rule">
            <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-8 py-6"><h2 className="h3">{t.name}</h2><span className="small muted">{t.line}</span></summary>
            <ul className="grid gap-x-12 pb-8 md:grid-cols-2">
              {articlesIn(t.id).map((a) => <li key={a.slug}><Link to={`/journal/${a.slug}`} viewTransition className="navlink flex min-h-12 items-center py-1.5"><span>{a.title}</span></Link></li>)}
            </ul>
          </details>
        ))}
      </div>
    </section>
  )
}
