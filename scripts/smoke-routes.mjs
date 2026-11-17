import { chromium } from 'playwright'
const routes = process.argv.slice(2).length ? process.argv.slice(2) : [
  '/', '/apps', '/apps/mycopd', '/apps/mycopd/resources', '/apps/luscii', '/apps/mycopd/express-interest',
  '/compare', '/cookies', '/manage-data', '/funding', '/resources', '/about',
  '/supplier-portal', '/supplier-portal/products', '/supplier-portal/statuses', '/supplier-portal/clear-data',
  '/catalogue/digital-therapeutics',
]
const b = await chromium.launch()
const c = await b.newContext({ viewport: { width: 1280, height: 900 } })
await c.addCookies([{ name: 'hs-gate', value: 'hs-gate-ok-9c4e2b71a8', url: 'http://localhost:3002' }])
await c.addInitScript(() => {
  if (location.pathname.startsWith('/supplier-portal') && !localStorage.getItem('hs-supplier-portal:state'))
    localStorage.setItem('hs-supplier-portal:state', JSON.stringify({ signedIn: true, products: {}, pages: {} }))
})
let bad = 0
for (const r of routes) {
  const p = await c.newPage()
  const errs = []
  p.on('pageerror', (e) => errs.push('pageerror: ' + e.message.split('\n')[0]))
  p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().split('\n')[0].slice(0, 160)) })
  const res = await p.goto('http://localhost:3002' + r, { waitUntil: 'domcontentloaded' }).catch((e) => ({ status: () => e.message }))
  await p.waitForTimeout(1800)
  const info = await p.evaluate(() => {
    const hs = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].map((h) => +h.tagName[1])
    let skip = 0
    for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) skip++
    return {
      h1: document.querySelectorAll('main h1').length,
      skip,
      font: getComputedStyle(document.body).fontFamily.split(',')[0],
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    }
  })
  if (process.env.SHOTS) {
    await p.screenshot({ path: `${process.env.SHOTS}/${r.replace(/[^a-z0-9]+/gi, '_') || 'home'}.png`, fullPage: true })
  }
  const ok = res.status() === 200 && errs.length === 0 && info.h1 === 1 && !info.skip && !info.overflow
  if (!ok) bad++
  console.log(ok ? 'ok  ' : 'BAD ', r, res.status(), JSON.stringify(info), errs.slice(0, 3).join(' | '))
  await p.close()
}
await b.close()
console.log(bad ? `${bad} routes need attention` : 'all routes ok')
