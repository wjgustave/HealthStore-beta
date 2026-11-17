/**
 * Smoke test for the rebuilt product. Needs the dev server on port 3002.
 *
 * Usage: node scripts/smoke-routes.mjs [path...]
 * With no paths it visits every baseline route (scripts/baseline-routes.mjs).
 * Each page must return the status recorded in docs/migration/baseline/index.json,
 * log no errors, have one h1, skip no heading level and not scroll sideways.
 * SHOTS=<dir> also saves a full-page screenshot. WIDTH sets the viewport width.
 * OUTLINE=1 prints the heading outline. WIDE=1 names the elements that run past the viewport.
 */
import fs from 'node:fs'
import { chromium } from 'playwright'
import { baselineRoutes } from './baseline-routes.mjs'

const baseURL = 'http://localhost:3002'
const GATE_COOKIE = 'hs-gate'
const GATE_TOKEN = 'hs-gate-ok-9c4e2b71a8'
const width = Number(process.env.WIDTH || 1280)

const baseline = new Map(
  JSON.parse(fs.readFileSync('docs/migration/baseline/index.json', 'utf8'))
    .results.filter((r) => r.state === 'first-load')
    .map((r) => [r.path, r.status]),
)
const routes = process.argv.slice(2).length ? process.argv.slice(2) : baselineRoutes().map((r) => r.path)

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width, height: 900 } })
await context.addCookies([{ name: GATE_COOKIE, value: GATE_TOKEN, url: baseURL }])
await context.addInitScript(() => {
  if (location.pathname.startsWith('/supplier-portal') && !localStorage.getItem('hs-supplier-portal:state'))
    localStorage.setItem('hs-supplier-portal:state', JSON.stringify({ signedIn: { email: 'brandson.sanderson@aurora-health.example', at: '2026-11-16T12:00:00.000Z' } }))
})

let bad = 0
for (const route of routes) {
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message.split('\n')[0]))
  page.on('console', (m) => {
    if (m.type() !== 'error') return
    const text = m.text().split('\n')[0]
    if (/Failed to load resource: the server responded with a status of 404/.test(text) && baseline.get(route) === 404) return
    errors.push('console: ' + text.slice(0, 160))
  })
  const res = await page.goto(baseURL + route, { waitUntil: 'domcontentloaded' }).catch((e) => ({ status: () => e.message }))
  await page.waitForTimeout(1500)
  const info = await page.evaluate(() => {
    const levels = [...document.querySelectorAll('main h1, main h2, main h3, main h4, main h5')].map((h) => +h.tagName[1])
    let skip = 0
    for (let i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) skip++
    return {
      h1: document.querySelectorAll('main h1').length,
      skip,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    }
  })
  if (process.env.OUTLINE) {
    console.log(
      await page.evaluate(() =>
        [...document.querySelectorAll('main h1, main h2, main h3, main h4, main h5')]
          .map((h) => `  ${h.tagName} ${h.textContent.trim().slice(0, 60)}`)
          .join('\n'),
      ),
    )
  }
  if (process.env.WIDE && info.overflow) {
    console.log(
      await page.evaluate(() =>
        [...document.querySelectorAll('body *')]
          .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
          .slice(0, 8)
          .map((el) => `  ${el.tagName.toLowerCase()}.${[...el.classList].join('.')} right=${Math.round(el.getBoundingClientRect().right)} "${el.textContent.trim().slice(0, 40)}"`)
          .join('\n'),
      ),
    )
  }
  if (process.env.SHOTS) {
    await page.screenshot({ path: `${process.env.SHOTS}/${route.replace(/[^a-z0-9]+/gi, '_') || 'home'}.png`, fullPage: true })
  }
  const expected = baseline.get(route) ?? 200
  const ok = res.status() === expected && errors.length === 0 && info.h1 === 1 && !info.skip && !info.overflow
  if (!ok) bad++
  console.log(ok ? 'ok  ' : 'BAD ', route, res.status(), JSON.stringify(info), errors.slice(0, 3).join(' | '))
  await page.close()
}
await browser.close()
console.log(bad ? `${bad} of ${routes.length} routes need attention` : `all ${routes.length} routes ok`)
process.exit(bad ? 1 : 0)
