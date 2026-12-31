// Functional checks on the running site. Usage: node tests/site.mjs [baseUrl]   (uses the installed Google Chrome)
import { chromium } from 'playwright-core'
const base = process.argv[2] ?? 'http://localhost:5181'
const b = await chromium.launch({ channel: 'chrome' })
const results = []
const ok = (name, pass, note = '') => results.push({ name, pass: Boolean(pass), note })
const problems = new Set()
const watch = (p) => {
  p.on('console', (m) => { if (m.type() === 'error') problems.add(m.text().slice(0, 180)) })
  p.on('pageerror', (e) => problems.add('page error: ' + e.message.slice(0, 180)))
  p.on('response', (r) => { if (r.status() >= 400) problems.add(r.status() + ' ' + r.url()) })
}
const routes = ['/', '/studio', '/projects', '/services', '/contact', '/credits', '/journal', '/journal/2-bhk-interior-planning', '/journal/hall-design', '/interior-designer', '/interior-designer-jaipur', '/modular-kitchen-jaipur', '/villa-interior-design-jaipur', '/interior-design-cost-jaipur', '/office-interior-designer-jaipur', '/modular-wardrobe-jaipur', '/interior-designer-bhilwara', '/modular-kitchen-bhilwara', '/best-interior-designer-jaipur-bhilwara', '/best-interior-designer', '/best-interior-designer-in-bhilwara', '/best-interior-designer-in-jaipur', '/3d-interior-designer-jaipur', '/3d-interior-designer-bhilwara', '/how-it-works', '/interior-design-cost-bhilwara', '/villa-bungalow-design-bhilwara', '/boutique-interior-design', '/living-room-design-jaipur', '/living-room-design-bhilwara', '/bedroom-design-jaipur', '/bedroom-design-bhilwara', '/frequently-asked-questions', '/aakansha-interiors', '/aakansha-interiors-bhilwara', '/aakansha-interiors-jaipur', '/best-interiors-near-me', '/home-decoration', '/villa-decoration', ...['pink-stone-villa', 'taupe-modular-kitchen', 'botanical-bedroom', 'palm-leaf-living-room', 'marble-panel-bedroom', 'stone-panel-living-room'].map((s) => '/projects/' + s)]
const crawl = async (p) => { await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) } }); await p.waitForTimeout(400) }

async function layout(w) {
  const phone = w < 800
  const c = await b.newContext({ viewport: { width: w, height: phone ? 800 : 860 }, hasTouch: phone, isMobile: phone, deviceScaleFactor: phone ? 2 : 1 })
  const p = await c.newPage(); watch(p)
  for (const r of routes) {
    await p.goto(base + r); await p.waitForTimeout(250); await crawl(p)
    // A lazy photograph may still be arriving; a broken one never completes with a size.
    await p.waitForFunction(() => [...document.images].every((i) => !i.getBoundingClientRect().width || (i.complete && i.naturalWidth)), null, { timeout: 6000 }).catch(() => {})
    const s = await p.evaluate(() => {
      const small = [...document.querySelectorAll('a,button,select,input')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.height && !e.closest('dialog,.skip,p') && b.height < 43 && !e.className.includes?.('fixed') }).map((e) => (e.getAttribute('aria-label') || e.textContent).slice(0, 30))
      const imgs = [...document.images].filter((i) => i.getBoundingClientRect().width && !(i.complete && i.naturalWidth)).map((i) => i.currentSrc || i.src)
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
      return { over: document.documentElement.scrollWidth - innerWidth, small, imgs, h1: document.querySelectorAll('h1').length, noalt: document.querySelectorAll('img:not([alt])').length, dup: ids.filter((x, i) => ids.indexOf(x) !== i), title: document.title, wa: document.querySelectorAll('a.whatsapp[href^="https://wa.me/918114494117?"]').length }
    })
    ok(`${w} ${r} layout`, s.over <= 0 && !s.imgs.length && s.h1 === 1 && s.wa === 1 && !s.noalt && !s.dup.length && (!phone || r === '/credits' || !s.small.length), JSON.stringify({ over: s.over, img: s.imgs.slice(0, 2), h1: s.h1, small: s.small.slice(0, 4), dup: s.dup }))
  }
  await c.close()
}
async function desktopFlow() {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); watch(p)
  await p.goto(base); await p.waitForTimeout(3500)
  for (const [n, u] of [['Studio', '/studio'], ['Projects', '/projects'], ['Services', '/services'], ['Contact', '/contact'], ['Home', '/']]) {
    await p.locator('header nav[aria-label=Main]').getByRole('link', { name: n }).click(); await p.waitForURL(base + u); ok('nav ' + n, await p.locator('header nav[aria-label=Main] [aria-current=page]', { hasText: n }).waitFor({ timeout: 3000 }).then(() => true, () => false))
  }
  await p.getByRole('link', { name: 'Explore Our Work' }).click(); await p.waitForURL('**/projects'); ok('hero main action', true)
  await p.getByRole('button', { name: 'Kitchens' }).click(); await p.waitForTimeout(200); ok('project filter', (await p.locator('article').count()) === 1)
  await p.locator('article a').first().click(); await p.waitForURL('**/projects/taupe-modular-kitchen'); ok('project opens at top', (await p.waitForTimeout(700), await p.evaluate(() => scrollY)) === 0)
  await p.getByRole('button', { name: /Enlarge/ }).first().click(); await p.keyboard.press('ArrowRight')
  ok('gallery opens and steps', (await p.locator('dialog[open]').innerText()).includes('2 of 3')); await p.keyboard.press('Escape'); ok('gallery closes on Escape', !(await p.locator('dialog[open]').count()))
  await p.goBack(); await p.waitForURL('**/projects'); ok('browser back', true)
  await p.goto(base + '/#spaces'); await p.goto(base)
  await p.getByRole('tab', { name: 'Living rooms' }).focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(1200)
  ok('rooms by keyboard', (await p.getByRole('tab', { name: 'Bedrooms' }).getAttribute('aria-selected')) === 'true' && (await p.locator('#space-panel img').count()) === 1)
  await p.getByRole('link', { name: /Bespoke Furniture/ }).first().click(); await p.waitForURL('**/services#bespoke-furniture'); await p.waitForTimeout(900)
  ok('service link lands on its section', await p.evaluate(() => Math.abs(document.getElementById('bespoke-furniture').getBoundingClientRect().top) < 200))
  await p.goto(base + '/nowhere'); ok('404 page', await p.getByText('This room does not exist').isVisible())
  await p.goto(base + '/projects/nowhere'); await p.getByText('This room does not exist').waitFor({ timeout: 5000 }).catch(() => {}); ok('unknown project', await p.getByText('This room does not exist').isVisible())
  await p.goto(base); await p.keyboard.press('Tab'); ok('skip link first', (await p.evaluate(() => document.activeElement.textContent)) === 'Skip to content')
  await p.close()
}
async function phoneFlow() {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, permissions: ['clipboard-read', 'clipboard-write'] })
  const p = await c.newPage(); watch(p); const urls = []; p.on('request', (r) => urls.push(r.url()))
  await p.goto(base); await p.waitForTimeout(3200)
  ok('phone downloads no 3D', !urls.some((u) => /salon\.glb|SalonScene|light-sun/.test(u)) && !(await p.locator('canvas').count()))
  await p.getByRole('button', { name: 'Evening' }).tap(); ok('phone light control', (await p.getByRole('button', { name: 'Evening' }).getAttribute('aria-pressed')) === 'true')
  const float = p.getByRole('link', { name: 'Chat on WhatsApp' }), at = await float.boundingBox()
  ok('WhatsApp button in the bottom right corner', at.x + at.width > 390 - 30 && at.x + at.width <= 390 && at.y > 600 && at.height >= 44, JSON.stringify(at))
  const lamps = await p.getByRole('button', { name: /^Lamps/ }).boundingBox()
  ok('WhatsApp button does not cover the light controls', lamps.x + lamps.width <= at.x || lamps.y + lamps.height <= at.y || lamps.y >= at.y + at.height, JSON.stringify([lamps, at]))
  const [chat] = await Promise.all([c.waitForEvent('page'), c.route('https://wa.me/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'ok' })).then(() => float.tap())])
  await chat.waitForURL('https://wa.me/**'); ok('WhatsApp button opens the chat', chat.url().startsWith('https://wa.me/918114494117?text=')); await chat.close()
  await p.getByRole('button', { name: 'Open menu' }).tap(); await p.waitForTimeout(300); ok('menu opens', await p.locator('dialog[open]').isVisible())
  const wa = await p.locator('dialog[open] a', { hasText: 'WhatsApp' }).getAttribute('href'); ok('WhatsApp link', wa.startsWith('https://wa.me/918114494117?') && wa.includes('text='), wa.slice(0, 50))
  await p.locator('dialog[open]').getByRole('link', { name: 'Contact' }).tap(); await p.waitForURL('**/contact'); await p.waitForTimeout(400); ok('menu closes after choosing', !(await p.locator('dialog[open]').count()))
  await p.getByRole('button', { name: 'Send on WhatsApp' }).tap()
  ok('empty form shows 6 errors', (await p.locator('[id^=e-]').count()) === 6); ok('focus on first error', (await p.evaluate(() => document.activeElement.id)) === 'f-name')
  await p.getByLabel('Full name').fill('Test Person'); await p.getByLabel('Phone').fill('12'); await p.getByLabel('Location').fill('Test City')
  await p.getByLabel('Project type').selectOption('Villa'); await p.getByLabel('Approximate budget').selectOption({ index: 2 }); await p.getByLabel('Message').fill('A quiet villa, please.')
  await p.getByRole('button', { name: 'Send on WhatsApp' }).tap(); ok('bad phone refused', (await p.locator('[id^=e-]').count()) === 1)
  await c.route('https://wa.me/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'ok' })) // never reaches WhatsApp
  await p.getByLabel('Phone').fill('+91 98765 43210')
  const [tab] = await Promise.all([p.waitForEvent('popup'), p.getByRole('button', { name: 'Send on WhatsApp' }).tap()]); await tab.waitForURL('https://wa.me/**')
  const sent = new URL(tab.url()); ok('form opens WhatsApp on the right number', sent.pathname === '/918114494117', sent.pathname)
  ok('WhatsApp carries the whole enquiry', ['Test Person', '+91 98765 43210', 'Villa', 'Test City', 'A quiet villa, please.'].every((x) => sent.searchParams.get('text').includes(x))); await tab.close()
  ok('says the visitor must press send', await p.getByText('Press send there to deliver it').isVisible())
  await p.getByRole('button', { name: 'Copy text' }).tap(); await p.waitForTimeout(200); ok('copy works', (await p.evaluate(() => navigator.clipboard.readText())).includes('Test Person'))
  await p.getByRole('button', { name: 'Edit the enquiry' }).tap(); ok('edit keeps the text', (await p.getByLabel('Full name').inputValue()) === 'Test Person')
  await p.goto(base); await p.getByRole('button', { name: 'East' }).tap(); ok('sun room changes', await p.locator('.sun[data-side=east]').isVisible())
  await p.getByRole('button', { name: 'Island' }).tap()
  ok('kitchen layout changes', (await p.locator('.unit-island[data-on]').count()) === 1 && (await p.locator('.unit-right[data-on]').count()) === 0)
  ok('kitchen asks on WhatsApp', decodeURIComponent(await p.getByRole('link', { name: 'Ask on WhatsApp' }).getAttribute('href')).includes('an island modular kitchen'))
  for (const r of ['/', '/studio', '/services', '/projects', '/contact']) {
    await p.goto(base + r); await p.waitForTimeout(500)
    const l = await p.locator('a[href^="https://wa.me/"]').evaluateAll((a) => a.map((x) => x.href)); ok('only WhatsApp contact on ' + r, l.length > 0 && l.every((h) => h.startsWith('https://wa.me/918114494117?text=')) && !(await p.locator('a[href^="mailto:"], a[href^="tel:"], input[type=email]').count()))
  }
  await c.close()
}
async function calm() {
  const c = await b.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }); const p = await c.newPage(); watch(p)
  await p.goto(base); await p.waitForTimeout(700); ok('reduced motion: still image, text shown', !(await p.locator('canvas').count()) && (await p.locator('h1').evaluate((e) => getComputedStyle(e.closest('.wrap')).opacity)) === '1'); await c.close()
  const n = await b.newContext({ viewport: { width: 1280, height: 800 } }); await n.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
  const q = await n.newPage(); watch(q); await q.goto(base); await q.waitForTimeout(3500); ok('no WebGL: still room, day light', !(await q.locator('canvas').count()) && (await q.locator('.hero-still').nth(1).evaluate((e) => getComputedStyle(e.parentElement).opacity)) === '1'); await n.close()
}
await Promise.all([Promise.all([1440, 1280, 768].map(layout)), desktopFlow()]); await Promise.all([Promise.all([390, 375, 360].map(layout)), phoneFlow(), calm()])
await b.close()
const bad = results.filter((r) => !r.pass)
console.log(`${results.length - bad.length}/${results.length} passed`); bad.forEach((r) => console.log('FAIL', r.name, r.note)); console.log('console/network problems:', problems.size, [...problems].slice(0, 8))
process.exit(bad.length || problems.size ? 1 : 0)
