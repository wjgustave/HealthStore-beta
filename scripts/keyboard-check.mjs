/**
 * Keyboard checks for plan section 13, item 6. Needs the dev server on port 3002.
 *
 * Usage: node scripts/keyboard-check.mjs
 * Every check uses the keyboard only (Tab, Shift+Tab, Enter, Space, arrows, Escape).
 * Results go to docs/migration/a11y/keyboard.json. Exits 1 if any check fails.
 */
import fs from 'node:fs'
import { chromium } from 'playwright'
import { baselineRoutes } from './baseline-routes.mjs'

const baseURL = 'http://localhost:3002'
const GATE_COOKIE = 'hs-gate'
const GATE_TOKEN = 'hs-gate-ok-9c4e2b71a8'

const browser = await chromium.launch()

async function open(route, { width = 1280, portal = true } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 } })
  await context.addCookies([{ name: GATE_COOKIE, value: GATE_TOKEN, url: baseURL }])
  await context.addInitScript((portal) => {
    localStorage.setItem('healthstore_analytics_consent', 'rejected')
    if (portal && location.pathname.startsWith('/supplier-portal') && !localStorage.getItem('hs-supplier-portal:state'))
      localStorage.setItem('hs-supplier-portal:state', JSON.stringify({ signedIn: { email: 'brandson.sanderson@aurora-health.example', at: '2026-11-16T12:00:00.000Z' } }))
  }, portal)
  const page = await context.newPage()
  await page.goto(baseURL + route, { waitUntil: 'domcontentloaded', timeout: 45_000 })
  await page.waitForTimeout(1200)
  return { page, close: () => context.close() }
}

const active = (page) =>
  page.evaluate(() => {
    const el = document.activeElement
    if (!el || el === document.body) return { tag: 'body' }
    return {
      tag: el.tagName.toLowerCase(),
      id: el.id,
      type: el.getAttribute('type'),
      classes: el.className && typeof el.className === 'string' ? el.className : '',
      text: (el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 60),
      expanded: el.getAttribute('aria-expanded'),
      selected: el.getAttribute('aria-selected'),
    }
  })

/** Press Tab until the focused element matches the selector. Returns how many presses it took, or -1. */
async function tabTo(page, selector, max = 150) {
  for (let i = 1; i <= max; i++) {
    await page.keyboard.press('Tab')
    if (await page.evaluate((s) => document.activeElement?.matches(s) ?? false, selector)) return i
  }
  return -1
}

const results = []
async function run(name, route, fn, options) {
  const { page, close } = await open(route, options)
  try {
    const detail = await fn(page)
    results.push({ name, route, pass: detail.pass, detail })
  } catch (err) {
    results.push({ name, route, pass: false, detail: { error: String(err).split('\n')[0] } })
  } finally {
    await close()
  }
  const last = results.at(-1)
  console.log(last.pass ? 'ok  ' : 'BAD ', name.padEnd(28), route, last.pass ? '' : JSON.stringify(last.detail))
}

await run('skip link', '/', async (page) => {
  await page.keyboard.press('Tab')
  const first = await active(page)
  await page.keyboard.press('Enter')
  await page.waitForTimeout(200)
  const after = await active(page)
  return { pass: first.classes.includes('nhsuk-skip-link') && after.id === 'maincontent', first, after }
})

for (const [route, width] of [
  ['/', 1280],
  ['/', 320],
  ['/catalogue/copd-and-pulmonary-rehab', 1280],
  ['/apps/mycopd', 1280],
  ['/supplier-portal', 1280],
]) {
  await run(`tab order (${width}px)`, route, async (page) => {
    const stops = []
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press('Tab')
      const stop = await page.evaluate(() => {
        const el = document.activeElement
        // The Next.js development overlay takes a tab stop in development only.
        if (!el || el === document.body || el.tagName === 'NEXTJS-PORTAL') return null
        const rect = el.getBoundingClientRect()
        const style = getComputedStyle(el)
        const all = [...document.querySelectorAll('*')]
        return {
          index: all.indexOf(el),
          visible: rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden',
          indicator: style.outlineStyle !== 'none' || style.boxShadow !== 'none' || style.backgroundColor !== 'rgba(0, 0, 0, 0)',
          positiveTabindex: el.tabIndex > 0,
          label: `${el.tagName.toLowerCase()} ${(el.textContent ?? el.getAttribute('aria-label') ?? '').trim().slice(0, 30)}`,
        }
      })
      if (stop && stops.length && stop.index === stops[0].index) break
      if (stop) stops.push(stop)
    }
    const real = stops
    const outOfOrder = real.filter((s, i) => i > 0 && s.index < real[i - 1].index).map((s) => s.label)
    const hidden = real.filter((s) => !s.visible).map((s) => s.label)
    const noIndicator = real.filter((s) => !s.indicator).map((s) => s.label)
    const positive = real.filter((s) => s.positiveTabindex).map((s) => s.label)
    return {
      pass: outOfOrder.length === 0 && hidden.length === 0 && noIndicator.length === 0 && positive.length === 0,
      stops: real.length,
      outOfOrder,
      hidden,
      noIndicator,
      positive,
    }
  }, { width })
}

// Links rendered with Next Link navigate on the client; header links load a new document.
for (const [route, link] of [
  ['/apps/mycopd', '.nhsuk-contents-list a[href="/apps/mycopd/how-it-helps"]'],
  ['/guidance-and-resources/guidance', 'main a[href^="/guidance-and-resources/guidance/"]'],
  ['/supplier-portal', 'main a[href^="/supplier-portal/"]'],
]) {
  await run('focus after route change', route, async (page) => {
    const presses = await tabTo(page, link)
    await page.evaluate(() => {
      window.__sameDocument = true
    })
    await page.keyboard.press('Enter')
    await page.waitForURL((url) => url.pathname !== route, { timeout: 10_000 })
    await page.waitForTimeout(800)
    const focused = await page.evaluate(() => {
      const el = document.activeElement
      return {
        clientNavigation: window.__sameDocument === true,
        path: location.pathname,
        tag: el?.tagName.toLowerCase(),
        id: el?.id,
        text: (el?.textContent ?? '').trim().slice(0, 50),
      }
    })
    return { pass: presses > 0 && focused.clientNavigation && (focused.tag === 'h1' || focused.id === 'maincontent'), focused }
  })
}

await run('header menu (320px)', '/', async (page) => {
  const toggle = page.locator('.nhsuk-header__menu-toggle')
  if (!(await toggle.isVisible())) return { pass: true, note: 'All navigation items fit at 320px, so the header shows no menu toggle.' }
  const presses = await tabTo(page, '.nhsuk-header__menu-toggle')
  await page.keyboard.press('Enter')
  const opened = await active(page)
  const listVisible = await page.locator('.nhsuk-header__menu-list').isVisible()
  await page.keyboard.press('Escape')
  const closed = await active(page)
  return {
    pass: presses > 0 && opened.expanded === 'true' && listVisible && closed.expanded === 'false' && closed.classes.includes('nhsuk-header__menu-toggle'),
    presses,
    opened,
    listVisible,
    closed,
  }
}, { width: 320 })

await run('tabs', '/DS/components/tabs.html', async (page) => {
  const presses = await tabTo(page, '.nhsuk-tabs__tab')
  const first = await active(page)
  await page.keyboard.press('ArrowRight')
  const second = await active(page)
  const panelShown = await page.evaluate(() => {
    const tab = document.activeElement
    const panel = document.querySelector(tab.getAttribute('href'))
    return panel ? !panel.classList.contains('nhsuk-tabs__panel--hidden') : false
  })
  return { pass: presses > 0 && first.selected === 'true' && second.selected === 'true' && second.text !== first.text && panelShown, first, second, panelShown }
})

await run('details', '/apps/mycopd/how-it-helps', async (page) => {
  const presses = await tabTo(page, '.nhsuk-details__summary')
  const isOpen = () => page.evaluate(() => document.activeElement.closest('details').open)
  const before = await isOpen()
  await page.keyboard.press('Enter')
  const afterEnter = await isOpen()
  await page.keyboard.press('Space')
  const afterSpace = await isOpen()
  return { pass: presses > 0 && afterEnter !== before && afterSpace === before, before, afterEnter, afterSpace }
})

for (const [route, button, prefilled] of [
  ['/apps/mycopd/express-interest/details', 'Continue', []],
  ['/supplier-portal/sign-in', 'Sign in', ['#email', '#password']],
]) {
  await run('error summary focus', route, async (page) => {
    for (const field of prefilled) {
      await tabTo(page, field)
      await page.keyboard.press('ControlOrMeta+A')
      await page.keyboard.press('Backspace')
    }
    await tabTo(page, `button[type="submit"], button:not([type])`)
    const button$ = await active(page)
    await page.keyboard.press('Enter')
    await page.waitForTimeout(600)
    const summary = await active(page)
    const presses = await tabTo(page, '.nhsuk-error-summary__list a', 3)
    const link = await active(page)
    await page.keyboard.press('Enter')
    await page.waitForTimeout(300)
    const target = await active(page)
    return {
      pass:
        button$.text.includes(button) &&
        summary.classes.includes('nhsuk-error-summary') &&
        presses > 0 &&
        ['input', 'textarea', 'select'].includes(target.tag),
      summary,
      link,
      target,
    }
  }, { portal: false })
}

await run('conditional reveal', '/supplier-portal/products/onboard/respira-cbt/value-proposition', async (page) => {
  const presses = await tabTo(page, 'input[name="b1-intended-use"]')
  const state = () =>
    page.evaluate(() => {
      const input = document.getElementById('b1-intended-use-other')
      const panel = document.getElementById(input.getAttribute('aria-controls') ?? input.dataset.ariaControls)
      return {
        focused: document.activeElement === input,
        expanded: input.getAttribute('aria-expanded'),
        shown: panel ? panel.getBoundingClientRect().height > 0 : false,
      }
    })
  const before = await state()
  let after = before
  for (let i = 0; i < 8 && !after.focused; i++) {
    await page.keyboard.press('ArrowDown')
    after = await state()
  }
  await page.waitForTimeout(200)
  after = await state()
  const intoPanel = await tabTo(page, '#b1-intended-use__other-details', 2)
  return { pass: presses > 0 && !before.shown && after.focused && after.shown && after.expanded === 'true' && intoPanel > 0, before, after, intoPanel }
})

await run('file upload', '/supplier-portal/products/onboard/respira-cbt/value-proposition/4', async (page) => {
  await tabTo(page, '#b4-data-flow-yes')
  await page.keyboard.press('Space')
  await tabTo(page, 'button[type="submit"], button:not([type])')
  const button = await active(page)
  await page.keyboard.press('Enter')
  await page.waitForURL(/value-proposition\/5$/, { timeout: 10_000 })
  await page.waitForTimeout(800)
  // The NHS file upload script hides the native input and gives keyboard users its drop-zone button.
  const presses = await tabTo(page, 'input[type="file"], .nhsuk-file-upload__drop-button', 250)
  const field = await active(page)
  const name = await page.evaluate(() => {
    const el = document.activeElement
    const ids = el?.getAttribute('aria-labelledby')?.split(' ') ?? []
    const named = ids.map((id) => document.getElementById(id)?.textContent?.trim()).filter(Boolean).join(' ')
    return (named || el?.labels?.[0]?.textContent?.trim() || '').replace(/\s+/g, ' ').slice(0, 80)
  })
  const chooser = page.waitForEvent('filechooser', { timeout: 3000 }).then(() => true, () => false)
  await page.keyboard.press('Enter')
  const opened = await chooser
  return { pass: presses > 0 && name.length > 0 && opened, button: button.text, presses, field, name, opened }
})

const sectionRoutes = baselineRoutes()
  .map((r) => r.path)
  .filter((p) => /\/supplier-portal\/published\/products\/[a-z-]+\/[a-z-]+$/.test(p) && !/preview|check-answers|confirmation/.test(p))
let addRoute = null
for (const route of sectionRoutes) {
  const { page, close } = await open(route)
  const found = (await page.getByRole('button', { name: /^Add (another|a) / }).count()) > 0
  await close()
  if (found) {
    addRoute = route
    break
  }
}
if (addRoute) {
  await run('add another', addRoute, async (page) => {
    const count = () => page.evaluate(() => document.querySelectorAll('fieldset[id*="-item-"]').length)
    const before = await count()
    const presses = await tabTo(page, 'button')
    let button = await active(page)
    let guard = 0
    while (!/^Add (another|a) /.test(button.text) && guard++ < 250) {
      await page.keyboard.press('Tab')
      button = await active(page)
    }
    await page.keyboard.press('Enter')
    await page.waitForTimeout(300)
    const added = await count()
    const afterAdd = await active(page)
    const inNewItem = await page.evaluate((n) => !!document.activeElement.closest(`fieldset[id$="-item-${n - 1}"]`), added)
    await tabTo(page, 'button', 20)
    let remove = await active(page)
    guard = 0
    while (!remove.text.startsWith('Remove') && guard++ < 20) {
      await page.keyboard.press('Tab')
      remove = await active(page)
    }
    await page.keyboard.press('Enter')
    await page.waitForTimeout(300)
    const afterRemove = await active(page)
    const removed = await count()
    return {
      pass:
        presses > 0 &&
        added === before + 1 &&
        inNewItem &&
        removed === before &&
        (removed > 0 ? afterRemove.tag === 'legend' : /^Add (another|a) /.test(afterRemove.text)),
      before,
      added,
      afterAdd,
      removed,
      afterRemove,
    }
  })
} else {
  results.push({ name: 'add another', route: null, pass: false, detail: { error: 'No route with an add another button was found' } })
  console.log('BAD  add another: no route with an add another button was found')
}

await browser.close()
fs.mkdirSync('docs/migration/a11y', { recursive: true })
fs.writeFileSync('docs/migration/a11y/keyboard.json', `${JSON.stringify({ results }, null, 2)}\n`)
const bad = results.filter((r) => !r.pass)
console.log(bad.length ? `${bad.length} of ${results.length} keyboard checks failed` : `all ${results.length} keyboard checks passed`)
process.exit(bad.length ? 1 : 0)
