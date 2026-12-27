// Writes one finished HTML file per address into dist/, plus sitemap.xml, robots.txt and 404.html.
import fs from 'node:fs'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
const { render, allPaths, indexPaths, site } = await import(pathToFileURL('node_modules/.prerender/prerender.js').href)
const shell = fs.readFileSync('dist/index.html', 'utf8'), esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const titles = new Set(), texts = new Set()
async function write(path, file) {
  const r = await render(path), u = site.url + path, m = (k, n, v) => `<meta ${k}="${n}" content="${esc(v)}" />`
  if (r.index && (titles.has(r.title) || texts.has(r.description) || !r.description)) throw new Error('Repeated or empty title or description: ' + path)
  titles.add(r.title); texts.add(r.description)
  const found = file !== 'dist/404.html'
  const head = [`<title>${esc(r.title)}</title>`, m('name', 'description', r.description), m('name', 'robots', r.index ? 'index, follow, max-image-preview:large' : 'noindex, follow'), found ? `<link rel="canonical" href="${u}" />` : '',
    path === '/' && site.googleVerification ? m('name', 'google-site-verification', site.googleVerification) : '',
    m('property', 'og:site_name', 'Aakansha Interiors'), m('property', 'og:type', path.startsWith('/journal/') ? 'article' : 'website'), m('property', 'og:title', r.title), m('property', 'og:description', r.description), found ? m('property', 'og:url', u) : '', m('property', 'og:image', r.image), m('name', 'twitter:card', 'summary_large_image'),
    r.schema.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': r.schema }).replace(/</g, '\\u003c')}</script>` : ''].filter(Boolean).join('\n    ')
  fs.mkdirSync(dirname(file), { recursive: true })
  fs.writeFileSync(file, shell.replace(/<!--head-->[\s\S]*?<!--\/head-->/, () => head).replace('<div id="root"></div>', () => `<div id="root"${found ? ` data-path="${path}"` : ''}>${r.html}</div>`))
}
for (const p of allPaths) await write(p, p === '/' ? 'dist/index.html' : `dist${p}.html`)
await write('/404', 'dist/404.html')
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexPaths.map((p) => `<url><loc>${site.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
console.log(`${allPaths.length} pages written, ${indexPaths.length} for search engines`)
process.exit()
