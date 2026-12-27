import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { nav, whatsappUrl } from '../../data/site'
import { track } from '../../utils/analytics'
import { Monogram, Wordmark } from '../ui/Monogram'

/** Sits at the top of each page and scrolls away with it. The menu is a native dialog: focus and Escape come from the browser. */
export function Header() {
  const { pathname } = useLocation()
  const dark = pathname === '/'
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const close = () => dialog.current?.close()
  useEffect(() => { close() }, [pathname])
  return (
    <header className={`${dark ? 'on-dark absolute inset-x-0 text-ivory' : 'relative border-b rule'} top-0 z-20`}>
      <div className="wrap flex h-20 items-center justify-between lg:h-24">
        <Link to="/" viewTransition aria-label="AAKANKSHA, home" className="flex min-h-12 items-center gap-4">
          <Monogram className="h-8 w-auto lg:h-9" />
          <Wordmark className="text-[19px] lg:text-[21px]" />
        </Link>
        <nav aria-label="Main" className="hidden gap-9 lg:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} viewTransition className="navlink flex min-h-12 items-center text-[15px] font-medium"><span>{n.label}</span></NavLink>
          ))}
        </nav>
        <button type="button" onClick={() => { dialog.current?.showModal(); setOpen(true) }} aria-expanded={open} aria-haspopup="dialog" className="-mr-3 grid size-12 place-items-center lg:hidden" aria-label="Open menu">
          <Menu size={24} strokeWidth={1.4} />
        </button>
      </div>
      <dialog ref={dialog} onClose={() => setOpen(false)} aria-label="Menu" className="menu on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night text-ivory">
        <div className="wrap flex min-h-full flex-col">
          <div className="flex h-20 items-center justify-between">
            <span className="flex items-center gap-4"><Monogram className="h-8 w-auto" /><Wordmark className="text-[19px]" /></span>
            <button type="button" onClick={close} className="-mr-3 grid size-12 place-items-center" aria-label="Close menu"><X size={24} strokeWidth={1.4} /></button>
          </div>
          <nav aria-label="Menu" className="my-auto flex flex-col py-8">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} onClick={close} className="border-b rule py-4 font-display text-[clamp(40px,11vw,56px)] leading-none aria-[current=page]:text-gold">{n.label}</NavLink>
            ))}
          </nav>
          <p className="flex flex-wrap items-center gap-x-8 pb-8">
            <a className="link" href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={() => track('whatsapp_clicked', { place: 'menu' })}><span>WhatsApp</span></a>
          </p>
        </div>
      </dialog>
    </header>
  )
}
