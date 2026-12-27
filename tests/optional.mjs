// Checks analytics consent with every outside request intercepted. Usage: node tests/optional.mjs
import { createServer } from 'vite'
import { chromium } from 'playwright-core'
process.env.VITE_POSTHOG_KEY = 'phc_test_only'; process.env.VITE_GA_ID = 'G-TESTONLY'; process.env.VITE_POSTHOG_HOST = 'https://ph.test'
const s = await createServer({ server: { port: 5189 }, cacheDir: 'node_modules/.vite-optional', logLevel: 'error' }); await s.listen()
const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 1200, height: 900 } }); let ph = 0, g = 0
await p.route('https://www.googletagmanager.com/**', (r) => { g++; return r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }) })
await p.route('https://ph.test/**', (r) => { ph++; return r.fulfill({ status: 200, json: {} }) })
const out = (n, x) => { console.log(x ? 'pass' : 'FAIL', n); if (!x) process.exitCode = 1 }
await p.goto('http://localhost:5189/contact'); await p.waitForTimeout(3500)
out('consent asked, nothing sent before it', (await p.getByRole('button', { name: 'Allow' }).isVisible()) && ph + g === 0)
await p.getByRole('button', { name: 'No, thank you' }).click(); await p.reload(); await p.waitForTimeout(3500); out('refusal is remembered and respected', ph + g === 0 && !(await p.getByRole('button', { name: 'Allow' }).count()))
await p.evaluate(() => localStorage.clear()); await p.reload(); await p.getByRole('button', { name: 'Allow' }).click(); await p.waitForTimeout(5000); out('events only after consent', ph > 0 && g === 1)
const sent = () => p.evaluate(() => window.dataLayer.map((a) => [...a].slice(0, 2).join(' ')))
out('Google counts the page once', (await sent()).filter((x) => x === 'event page_view').length === 1)
await p.evaluate(() => document.addEventListener('click', (e) => e.target.closest('a[href*="wa.me"]') && e.preventDefault())); await p.locator('footer a[href*="wa.me"]').click()
out('a WhatsApp click counts as a lead', (await sent()).includes('event generate_lead'))
await b.close(); await s.close(); process.exit()
