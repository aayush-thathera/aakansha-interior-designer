// Reads every built page the way a search engine does, without running its scripts. Usage: node tests/seo.mjs (after npm run build)
import fs from 'node:fs'
const get = (p) => fs.readFileSync(p === '/' ? 'dist/index.html' : `dist${p}.html`, 'utf8')
const map = fs.readFileSync('dist/sitemap.xml', 'utf8'), paths = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
const bad = [], linked = new Map(), say = (p, x) => bad.push(`${p}: ${x}`); let least = 1e9, longTitles = 0
for (const p of paths) {
  const h = get(p), one = (r) => h.match(r)?.[1] ?? ''
  const title = one(/<title>(.*?)<\/title>/).replace(/&amp;/g, '&'), d = one(/name="description" content="(.*?)"/)
  if (!title) say(p, 'no title'); if (title.length > 65) longTitles++
  if (d.length < 40 || d.length > 175) say(p, 'description of ' + d.length)
  if ((h.match(/<h1[ >]/g) ?? []).length !== 1) say(p, 'h1 count')
  if (new URL(one(/rel="canonical" href="(.*?)"/)).pathname !== p) say(p, 'canonical')
  if (!/name="robots" content="index/.test(h)) say(p, 'robots')
  JSON.parse(one(/ld\+json">(.*?)<\/script>/))
  const main = h.slice(h.indexOf('<main'), h.indexOf('</main>')), words = main.replace(/<[^>]+>/g, ' ').split(/\s+/).length; least = Math.min(least, words); if (words < 90) say(p, 'only ' + words + ' words')
  if (/<img(?![^>]*alt=)/.test(h)) say(p, 'image without alt')
  for (const [, l] of h.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) { if (!fs.existsSync(l === '/' ? 'dist/index.html' : `dist${l}.html`)) say(p, 'broken link ' + l); if (l !== p) linked.set(l, (linked.get(l) ?? 0) + 1) }
}
for (const p of paths) if (!linked.get(p)) say(p, 'no page links here')
if (!/noindex/.test(get('/404')) || !/noindex/.test(get('/projects/private-spaces'))) say('404 and samples', 'should be noindex')
console.log(paths.length, 'pages read; fewest words', least, '; titles over 65 characters', longTitles, '; problems', bad.length); bad.slice(0, 12).forEach((x) => console.log(x)); if (bad.length) process.exitCode = 1
