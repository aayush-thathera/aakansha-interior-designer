import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration, useLocation } from 'react-router-dom'
import './styles/index.css'
import { Header } from './components/navigation/Header'
import { Footer } from './components/footer/Footer'
import { Consent } from './components/ui/Consent'
import { initAnalytics, page } from './utils/analytics'
import Home from './pages/Home'
import { NotFound, RouteError } from './pages/NotFound'

document.documentElement.classList.add('js')

function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => { page(pathname) }, [pathname])
  useEffect(() => {
    if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
  }, [pathname, hash])
  return (
    <>
      <a href="#main" className="btn btn-solid fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none"><Outlet /></main>
      <Footer />
      <Consent />
      <ScrollRestoration />
    </>
  )
}
const page_ = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default })

const router = createBrowserRouter([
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
      { path: '*', element: <NotFound /> },
    ],
  },
])
createRoot(document.getElementById('root')!).render(<StrictMode><RouterProvider router={router} /></StrictMode>)
initAnalytics()
