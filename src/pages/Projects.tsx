import { useState } from 'react'
import { ProjectCard } from '../components/portfolio/ProjectCard'
import { projects } from '../data/projects'
import { track } from '../utils/analytics'
import { Closing } from './Studio'

const groups = [{ id: 'all', label: 'All' }, { id: 'villas', label: 'Villas' }, { id: 'kitchens', label: 'Kitchens' }, { id: 'bedrooms', label: 'Bedrooms' }, { id: 'living', label: 'Living rooms' }]
const layout = ['md:col-span-7', 'md:col-span-5 md:mt-28', 'md:col-span-5', 'md:col-span-7 md:mt-20', 'md:col-span-7', 'md:col-span-5 md:mt-28']

export default function Projects() {
  const [group, set] = useState('all')
  const shown = projects.filter((p) => group === 'all' || p.group === group)
  return (
    <>
      <section className="wrap pb-section pt-14 lg:pt-20">
        <h1 className="display">Projects</h1>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-16 gap-y-6 lg:mt-8">
          <p className="lead max-w-[48ch]">Homes designed by Aakansha, shown as 3D views. Colours, storage and lighting are settled at this stage, before the work starts on site.</p>
          <div role="group" aria-label="Filter projects" className="-ml-3 flex flex-wrap">
            {groups.map((g) => <button key={g.id} type="button" aria-pressed={g.id === group} onClick={() => { set(g.id); track('portfolio_filtered', { group: g.id }) }} className="min-h-12 px-3 text-taupe-ink aria-pressed:text-espresso aria-pressed:underline aria-pressed:underline-offset-8">{g.label}</button>)}
          </div>
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-12 lg:mt-16 lg:gap-y-24">
          {shown.map((p, i) => <ProjectCard key={p.slug} project={p} className={layout[i]} ratio="aspect-[4/3]" sizes="(min-width: 768px) 56vw, 100vw" priority={i === 0} />)}
        </div>
      </section>
      <Closing />
    </>
  )
}
