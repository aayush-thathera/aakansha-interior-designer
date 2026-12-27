import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './styles/index.css'
import { routes } from './routes'
import { initAnalytics } from './utils/analytics'

document.documentElement.classList.add('js')
const root = document.getElementById('root')!
const router = createBrowserRouter(routes)
const app = <StrictMode><RouterProvider router={router} /></StrictMode>

// Built pages already hold their text: wait for this page's code, then bring the same markup to life.
if (root.dataset.path === location.pathname.replace(/(.)\/$/, '$1')) {
  const start = () => { hydrateRoot(root, app); initAnalytics() }
  if (router.state.initialized) start()
  else { const stop = router.subscribe((s) => { if (s.initialized) { stop(); start() } }) }
} else { root.replaceChildren(); createRoot(root).render(app); initAnalytics() }
