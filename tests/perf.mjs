// Scroll, frame and memory measurements on the production build. Usage: node tests/perf.mjs [baseUrl]
// Emulation runs on this computer's processor and graphics: it finds stutter caused by the page, it cannot certify a real phone.
import { chromium } from 'playwright-core'
const base = process.argv[2] ?? 'http://localhost:5181'
const b = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu', '--use-angle=metal', '--ignore-gpu-blocklist', '--js-flags=--expose-gc'] })
const probe = () => {
  window.__p = { long: [], cls: 0, frames: [], draws: 0, x: 0, ev: 0 }
  new PerformanceObserver((l) => l.getEntries().forEach((e) => __p.long.push(Math.round(e.duration)))).observe({ type: 'longtask', buffered: true })
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) __p.cls += e.value })).observe({ type: 'layout-shift', buffered: true })
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { __p.ev = Math.max(__p.ev, e.duration) })).observe({ type: 'event', durationThreshold: 16, buffered: true })
  const d = WebGL2RenderingContext.prototype.drawElements; WebGL2RenderingContext.prototype.drawElements = function (...a) { __p.draws++; return d.apply(this, a) }
  window.__rec = (on) => { __p.on = on; if (!on) return; __p.frames = []; let t = performance.now(); const f = (n) => { __p.frames.push(n - t); t = n; __p.x = Math.max(__p.x, Math.abs(scrollX)); if (__p.on) requestAnimationFrame(f) }; requestAnimationFrame(f) }
}
const stats = (f) => { const s = f.slice(2).sort((a, b) => a - b), q = (k) => +s[Math.min(s.length - 1, Math.floor(s.length * k))].toFixed(1); return { fps: +(1000 / (s.reduce((a, b) => a + b, 0) / s.length)).toFixed(1), median: q(0.5), p95: q(0.95), p99: q(0.99), worst: +s.at(-1).toFixed(1), over50ms: s.filter((x) => x > 50).length, frames: s.length } }

async function phone(name, path, cpu, passes) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36' })
  await c.addInitScript(probe); const p = await c.newPage(), cdp = await c.newCDPSession(p)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu }); await p.goto(base + path); await p.waitForTimeout(3500)
  const load = await p.evaluate(() => ({ longTasksWhileLoading: [...__p.long], lcp: 0, h: document.documentElement.scrollHeight - innerHeight }))
  const heap = async () => { await p.evaluate(() => gc()); return +(await p.evaluate(() => performance.memory.usedJSHeapSize / 1e6)).toFixed(1) }
  const h0 = await heap(); await p.evaluate(() => { __p.long = []; __rec(true) })
  for (let i = 0; i < passes; i++) for (const d of [-1, 1]) await cdp.send('Input.synthesizeScrollGesture', { x: 195, y: 420, yDistance: d * load.h, speed: 3600, gestureSourceType: 'touch' })
  const r = await p.evaluate(() => { __rec(false); return { ...__p, y: scrollY } })
  const t0 = Date.now(); await p.evaluate(() => scrollTo(0, 0)); await p.getByRole('button', { name: 'Open menu' }).tap(); await p.locator('dialog[open]').waitFor(); const tap = Date.now() - t0
  console.log(name, JSON.stringify({ cpu: cpu + 'x slower', passes, ...stats(r.frames), longTasksInScroll: r.long, cls: +r.cls.toFixed(4), sideways: r.x, heapMB: [h0, await heap()], webglDraws: r.draws, menuMs: tap, loadLongTasks: load.longTasksWhileLoading }))
  await c.close()
}
async function desktop() {
  const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); await c.addInitScript(probe); const p = await c.newPage(), cdp = await c.newCDPSession(p)
  await p.goto(base); await p.waitForSelector('canvas', { timeout: 15000 }); await p.waitForTimeout(6000)
  const loadLong = await p.evaluate(() => { const l = __p.long; __p.long = []; return l })
  const idle = await p.evaluate(async () => { const a = __p.draws; await new Promise((r) => setTimeout(r, 1500)); return __p.draws - a })
  await p.evaluate(() => __rec(true)); const s = Date.now()
  for (let i = 0; Date.now() - s < 5000; i++) { await p.mouse.move(720 + 650 * Math.sin(i / 14), 450 + 380 * Math.cos(i / 19)) }
  const mv = await p.evaluate(() => { __rec(false); return __p.frames })
  await p.getByRole('button', { name: 'Evening' }).click(); await p.evaluate(() => __rec(true)); await p.waitForTimeout(2500); const relight = await p.evaluate(() => { __rec(false); return __p.frames })
  await p.mouse.move(700, 450); await p.waitForTimeout(2500); await p.evaluate(() => __rec(true))
  const h = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); const d0 = await p.evaluate(() => __p.draws)
  await cdp.send('Input.synthesizeScrollGesture', { x: 700, y: 450, yDistance: -h, speed: 4000, gestureSourceType: 'mouse' })
  const off = await p.evaluate(async () => { const a = __p.draws; await new Promise((r) => setTimeout(r, 800)); return __p.draws - a })
  await p.mouse.move(300, 300); await p.mouse.move(900, 500); await p.waitForTimeout(500)
  const sc = await p.evaluate((d0) => { __rec(false); return { f: __p.frames, during: __p.draws - d0, long: __p.long, cls: __p.cls } }, d0)
  console.log('desktop pointer over 3D', JSON.stringify(stats(mv))); console.log('desktop evening/day change', JSON.stringify(stats(relight)))
  console.log('desktop scroll', JSON.stringify({ ...stats(sc.f), longTasksAfterLoad: sc.long, cls: +sc.cls.toFixed(4), drawsWhenIdle: idle, drawsOffscreen: off, drawsWhileScrolling: sc.during, loadLongTasks: loadLong }))
  const heap = async () => { await p.evaluate(() => gc()); return +(await p.evaluate(() => performance.memory.usedJSHeapSize / 1e6)).toFixed(1) }
  const nav = p.locator('header nav[aria-label=Main]'), mem = []
  await p.evaluate(() => scrollTo(0, 0))
  for (let i = 0; i < 6; i++) { await nav.getByRole('link', { name: 'Contact' }).click(); await p.waitForTimeout(500); mem.push(await heap()); await nav.getByRole('link', { name: 'Home' }).click(); await p.waitForSelector('canvas'); await p.waitForTimeout(1600) }
  console.log('memory after leaving the 3D page six times (MB)', JSON.stringify(mem)); await c.close()
}
await desktop(); await phone('phone home', '/', 4, 3); await phone('slow phone home', '/', 6, 1); await phone('phone project', '/projects/contemporary-villas', 4, 1)
await b.close()
