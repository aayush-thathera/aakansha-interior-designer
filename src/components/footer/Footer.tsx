import { Link } from 'react-router-dom'
import { pageGroups } from '../../data/jaipur'
import { nav, site, whatsappUrl } from '../../data/site'
import { track } from '../../utils/analytics'
import { Monogram, Wordmark } from '../ui/Monogram'
import { Fold } from '../ui/Reveal'

/** WhatsApp is the only contact route. Social links appear once their address is filled in. */
export function ContactLinks({ place, className = '' }: { place: string; className?: string }) {
  const social = (label: string, url: string) => url && <li><a className="link" href={url} target="_blank" rel="noreferrer"><span>{label}</span></a></li>
  return (
    <ul className={className}>
      <li><a className="link" href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_clicked', { place })}><span>WhatsApp</span></a></li>
      {social('Pinterest', site.pinterest)}
    </ul>
  )
}

export function Footer() {
  return (
    <footer className="on-dark bg-night text-ivory">
      <div className="wrap grid gap-y-14 pb-24 pt-20 md:grid-cols-12 md:pt-28">
        <div className="md:col-span-6">
          <Fold as="div" className="fold-turn w-fit"><div className="fold-plane"><Monogram className="h-20 w-auto md:h-28" title="AAKANSHA monogram" /></div></Fold>
          <Wordmark className="mt-8 block text-[26px]" />
          <p className="muted mt-4 max-w-[32ch]">Interior design for homes, villas, kitchens and shops in Jaipur and Bhilwara.</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul>{nav.map((n) => <li key={n.to}><Link className="navlink inline-flex min-h-12 items-center" to={n.to} viewTransition><span>{n.label}</span></Link></li>)}</ul>
        </nav>
        <div className="md:col-span-3">
          <ContactLinks place="footer" />
        </div>
        <nav aria-label="Pages by city" className="grid gap-x-10 md:col-span-12 md:grid-cols-3">
          {pageGroups.map((g) => (
            <details key={g.name} className="footer-group border-t rule">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between">{g.name}</summary>
              <ul className="pb-6">{g.pages.map((l) => <li key={l.path}><Link className="navlink inline-flex min-h-12 items-center" to={l.path} viewTransition><span>{l.label}</span></Link></li>)}</ul>
            </details>
          ))}
        </nav>
        <div className="small muted flex flex-wrap justify-between gap-x-8 border-t rule pt-4 md:col-span-12">
          <p className="py-3">© {new Date().getFullYear()} AAKANSHA</p>
          <Link className="link" to="/credits" viewTransition><span>Image credits and privacy</span></Link>
        </div>
      </div>
    </footer>
  )
}
