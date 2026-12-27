import { useState } from 'react'
import { ProjectCard } from '../components/portfolio/ProjectCard'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks'
import { track } from '../utils/analytics'
import { Closing } from './Studio'

const groups = [
  { id: 'all', label: 'All', match: () => true },
  { id: 'homes', label: 'Homes', match: (s: string) => ['luxury-residences', 'contemporary-villas', 'private-spaces'].includes(s) },
  { id: 'apartments', label: 'Apartments', match: (s: string) => ['modern-apartments', 'penthouse-interiors'].includes(s) },
  { id: 'commercial', label: 'Commercial', match: (s: string) => s === 'commercial-interiors' },
]
const layout = [
  { className: 'md:col-span-7', ratio: 'aspect-[3/2]' }, { className: 'md:col-span-5 md:mt-28', ratio: 'aspect-[4/5]' },
  { className: 'md:col-span-5', ratio: 'aspect-[4/5]' }, { className: 'md:col-span-7 md:mt-20', ratio: 'aspect-[3/2]' },
  { className: 'md:col-span-7', ratio: 'aspect-[3/2]' }, { className: 'md:col-span-5 md:mt-28', ratio: 'aspect-[4/5]' },
]
const sorted = ['penthouse-interiors', 'luxury-residences', 'private-spaces', 'contemporary-villas', 'modern-apartments', 'commercial-interiors'].map((s) => projects.find((p) => p.slug === s)!)

export default function Projects() {
  usePageTitle('Projects', 'Residences, villas, apartments, penthouses, private rooms and commercial interiors by AAKANKSHA.')
  const [group, set] = useState('all')
  const shown = sorted.filter((p) => groups.find((g) => g.id === group)!.match(p.slug))
  return (
    <>
      <section className="wrap pb-section pt-14 lg:pt-20">
        <h1 className="display">Projects</h1>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-16 gap-y-6 lg:mt-8">
          <p className="lead max-w-[48ch]">Six sample studies show the range of work. They will be replaced by the studio’s completed projects.</p>
          <div role="group" aria-label="Filter projects" className="-ml-3 flex flex-wrap">
            {groups.map((g) => <button key={g.id} type="button" aria-pressed={g.id === group} onClick={() => { set(g.id); track('portfolio_filtered', { group: g.id }) }} className="min-h-12 px-3 text-taupe-ink aria-pressed:text-espresso aria-pressed:underline aria-pressed:underline-offset-8">{g.label}</button>)}
          </div>
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-12 lg:mt-16 lg:gap-y-24">
          {shown.map((p, i) => <ProjectCard key={p.slug} project={p} {...layout[i]} sizes="(min-width: 768px) 56vw, 100vw" priority={i === 0} />)}
        </div>
      </section>
      <Closing />
    </>
  )
}
