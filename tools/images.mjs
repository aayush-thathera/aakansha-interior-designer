// Downloads the licensed placeholder photographs, applies one shared grade and writes AVIF/WebP sizes.
// Usage: node tools/images.mjs   (needs tools/images.source.json)
import fs from 'node:fs'
import sharp from 'sharp'
const src = JSON.parse(fs.readFileSync(new URL('./images.source.json', import.meta.url)))
const out = new URL('../public/images/', import.meta.url)
fs.mkdirSync(out, { recursive: true })
const manifest = {}
const work = Object.entries(src)
async function one([key, s]) {
  const max = s.w >= s.h ? 2000 : 1400
  const buf = Buffer.from(await (await fetch(`${s.raw}&w=${max}&q=88&fm=jpg&fit=max`)).arrayBuffer())
  // Shared grade: slightly calmer colour, a warm cast, gently lifted blacks.
  const graded = await sharp(buf).modulate({ saturation: s.sat ?? 0.82, brightness: s.bright ?? 1 })
    .recomb([[1.02, 0.01, 0], [0.005, 0.995, 0], [0, 0.02, 0.93]]).linear(0.965, 6).toBuffer()
  const meta = await sharp(graded).metadata()
  const widths = [480, 800, 1200, 2000].filter((w) => w < meta.width).concat(meta.width < 2000 ? [meta.width] : [2000])
  const sizes = [...new Set(widths)].sort((a, b) => a - b)
  for (const w of sizes) {
    await sharp(graded).resize({ width: w }).avif({ quality: w > 1300 ? 48 : 52, effort: 3 }).toFile(new URL(`${key}-${w}.avif`, out).pathname.replaceAll('%20', ' '))
  }
  await sharp(graded).resize({ width: Math.min(1200, meta.width) }).webp({ quality: 74 }).toFile(new URL(`${key}.webp`, out).pathname.replaceAll('%20', ' '))
  const { data } = await sharp(graded).resize(1, 1).raw().toBuffer({ resolveWithObject: true })
  manifest[key] = { w: meta.width, h: meta.height, sizes, color: '#' + [...data].slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join('') }
}
const n = 3
await Promise.all(Array.from({ length: n }, async () => { while (work.length) await one(work.shift()) }))
fs.writeFileSync(new URL('../src/data/images.json', import.meta.url), JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 1))
console.log(Object.keys(manifest).length, 'images')
