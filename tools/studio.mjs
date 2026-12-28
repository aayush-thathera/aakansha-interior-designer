// Turns Aakansha's own designs in tools/studio into AVIF/WebP sizes and adds them to src/data/images.json. Colours are left as designed.
// Usage: node tools/studio.mjs   (run it again after tools/images.mjs, which rewrites the list)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
const root = fileURLToPath(new URL('..', import.meta.url)), from = path.join(root, 'tools/studio'), out = path.join(root, 'public/images'), list = path.join(root, 'src/data/images.json')
const manifest = JSON.parse(fs.readFileSync(list))
for (const file of fs.readdirSync(from).filter((f) => /\.(webp|png|jpe?g)$/i.test(f))) {
  const key = path.parse(file).name, img = path.join(from, file), { width: w, height: h } = await sharp(img).metadata()
  const sizes = [...new Set([480, 800, 1200, 2000].map((n) => Math.min(n, w)))]
  await Promise.all(sizes.map((n) => sharp(img).resize({ width: n }).avif({ quality: 56, effort: 4 }).toFile(path.join(out, `${key}-${n}.avif`))))
  await sharp(img).resize({ width: Math.min(1200, w) }).webp({ quality: 78 }).toFile(path.join(out, `${key}.webp`))
  const data = await sharp(img).removeAlpha().resize(1, 1).raw().toBuffer()
  manifest[key] = { w, h, sizes, color: '#' + [...data].slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join('') }
}
fs.writeFileSync(list, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 1))
console.log(Object.keys(manifest).length, 'images listed')
