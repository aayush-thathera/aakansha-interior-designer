import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks'
export function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="wrap flex min-h-[70svh] flex-col items-start justify-center py-section">
      <h1 className="display max-w-[12ch]">This room does not exist</h1>
      <p className="lead mt-6">The page may have moved. The projects are a good place to begin again.</p>
      <Link to="/projects" viewTransition className="btn btn-solid mt-8">See the projects</Link>
    </section>
  )
}
export function RouteError() {
  return (
    <main className="wrap flex min-h-svh flex-col items-start justify-center">
      <h1 className="h2">This page could not be loaded</h1>
      <p className="lead mt-4">Please check your connection and try again.</p>
      <button type="button" className="btn btn-solid mt-8" onClick={() => location.reload()}>Reload the page</button>
    </main>
  )
}
