import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation, type RouteObject } from 'react-router-dom'
import { Header } from './components/navigation/Header'
import { Footer } from './components/footer/Footer'
import { Consent } from './components/ui/Consent'
import { WhatsAppButton } from './components/ui/WhatsAppButton'
import { page } from './utils/analytics'
import { articleBySlug, readArticle } from './data/journal'
import { localPages } from './data/jaipur'
import { head } from './data/seo'
import { site } from './data/site'
import Home from './pages/Home'
import { NotFound, RouteError } from './pages/NotFound'

function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const clean = pathname.replace(/(.)\/$/, '$1'), h = head(clean), set = (q: string, a: string, v: string) => document.querySelector(q)?.setAttribute(a, v)
    document.title = h.title
    if (h.description) set('meta[name="description"]', 'content', h.description)
    set('link[rel="canonical"]', 'href', site.url + clean); set('meta[name="robots"]', 'content', h.index ? 'index, follow' : 'noindex, follow')
    page(pathname)
  }, [pathname])
  useEffect(() => {
    if (hash) requestAnimationFrame(() => { const el = document.getElementById(hash.slice(1)); if (el instanceof HTMLDetailsElement) el.open = true; el?.scrollIntoView() })
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="btn btn-solid fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none"><Outlet /></main>
      <Footer />
      <WhatsAppButton />
      <Consent />
      <ScrollRestoration />
    </>
  )
}
const page_ = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default })

export const routes: RouteObject[] = [
  {
    element: <Layout />, errorElement: <RouteError />, hydrateFallbackElement: <div className="min-h-svh bg-ivory" />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/studio', lazy: page_(() => import('./pages/Studio')) },
      { path: '/projects', lazy: page_(() => import('./pages/Projects')) },
      { path: '/projects/:slug', lazy: page_(() => import('./pages/ProjectDetail')) },
      { path: '/services', lazy: page_(() => import('./pages/Services')) },
      { path: '/contact', lazy: page_(() => import('./pages/Contact')) },
      { path: '/credits', lazy: page_(() => import('./pages/Credits')) },
      { path: '/journal', lazy: page_(() => import('./pages/Journal')) },
      { path: '/journal/:slug', loader: ({ params }) => articleBySlug(params.slug) ? readArticle(params.slug) : null, lazy: page_(() => import('./pages/Article')) },
      ...localPages.map((l) => ({ path: l.path, lazy: page_(() => import('./pages/Local')) })),
      { path: '*', element: <NotFound /> },
    ],
  },]
