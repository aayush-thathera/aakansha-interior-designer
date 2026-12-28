import { Link, useViewTransitionState } from 'react-router-dom'
import type { Project } from '../../data/projects'
import { Picture } from '../ui/Picture'
import { Reveal } from '../ui/Reveal'
import { Tilt } from '../ui/Tilt'

interface Props { project: Project; ratio: string; sizes: string; className?: string; priority?: boolean }
export function ProjectCard({ project: p, ratio, sizes, className = '', priority }: Props) {
  const to = `/projects/${p.slug}`
  const moving = useViewTransitionState(to)
  return (
    <article className={className}>
      <Link to={to} viewTransition className="group block">
        <Tilt><Reveal image>
          <Picture {...p.views[0]} sizes={sizes} priority={priority} className={`zoom ${ratio}`} style={moving ? { viewTransitionName: 'project' } : undefined} />
        </Reveal></Tilt>
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6">
          <h3 className="h3">{p.title}</h3>
          <span className="small muted shrink-0">3D design</span>
        </div>
        <p className="muted mt-1 max-w-[44ch]">{p.line}</p>
      </Link>
    </article>
  )
}
