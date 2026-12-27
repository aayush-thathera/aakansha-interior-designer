import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router-dom'
import { routes } from './routes'
import { readArticle } from './data/journal'
import { allPaths, head, indexPaths } from './data/seo'
import { site } from './data/site'

const handler = createStaticHandler(routes)
/** The finished HTML of one address: page text plus everything a search engine reads in the head. */
export async function render(path: string) {
  const context = await handler.query(new Request(site.url + path))
  if (context instanceof Response) throw new Error(`${path} answered ${context.status}`)
  const html = renderToString(<StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} />)
  return { html, ...head(path, path.startsWith('/journal/') ? await readArticle(path.split('/')[2]) : null) }
}
export { allPaths, indexPaths, site }
