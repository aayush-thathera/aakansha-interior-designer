// Lists the articles in src/content/journal/*.md so pages can link to them without loading every text. Runs before dev and build.
import fs from 'node:fs'
const dir = new URL('../src/content/journal/', import.meta.url), seen = new Set()
const list = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).flatMap((f) => fs.readFileSync(new URL(f, dir), 'utf8').split(/^=== /m).slice(1).map((b) => {
  const [slug, title, room] = b.split('\n')[0].split('|').map((s) => s.trim())
  if (seen.has(slug)) throw new Error('Two articles share the address ' + slug); seen.add(slug)
  return [slug, title, f.slice(0, -3), room]
}))
fs.writeFileSync(new URL('../src/data/journal.json', import.meta.url), '[\n' + list.map((x) => JSON.stringify(x)).join(',\n') + '\n]\n')
console.log(list.length, 'articles')
