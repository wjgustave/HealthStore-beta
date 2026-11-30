/**
 * Phase 0 baseline captures.
 *
 * Visits every route from scripts/baseline-routes.mjs and saves a full-page
 * screenshot and an accessibility snapshot. First load is captured at
 * 320, 641, 769 and 1280px. JavaScript-off is captured at 320 and 1280.
 * Cookie and compare states are captured on the routes they change.
 *
 * The site gate cookie is set for every route except /gate, which middleware
 * redirects away from once the gate is unlocked.
 *
 * CAPTURE_DIR writes somewhere other than docs/migration/baseline, for example
 * docs/migration/after. CAPTURE_WIDTHS (comma separated) replaces the first-load widths.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { config as loadEnv } from 'dotenv'
import { sealData } from 'iron-session'
import { chromium } from 'playwright'
import { baselineRoutes, REDIRECT_PROBES, routeSlug } from './baseline-routes.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, process.env.CAPTURE_DIR ?? path.join('docs', 'migration', 'baseline'))
const baseURL = process.env.BASELINE_URL ?? 'http://127.0.0.1:3002'
const GATE_COOKIE = 'hs-gate'
const GATE_TOKEN = 'hs-gate-ok-9c4e2b71a8'

const WIDTHS = process.env.CAPTURE_WIDTHS ? process.env.CAPTURE_WIDTHS.split(',').map(Number) : [320, 641, 769, 1280]
const JS_OFF_WIDTHS = [320, 1280]

const COMPARE_ONE = ['mycopd']
const COMPARE_FULL = ['mycopd', 'luscii-copd', 'copdhub', 'wellinks']

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function writeJson(file, data) {
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)
}

async function waitForServer() {
  const deadline = Date.now() + 120_000
  while (Date.now() < deadline) {
    try {
      const res = await fetch(baseURL, { redirect: 'manual' })
      if (res.status < 500) return
    } catch {
      /* server still starting */
    }
    await new Promise((r) => setTimeout(r, 1000))
  }
  throw new Error(`Dev server did not respond at ${baseURL}`)
}

function initScript({ consent, compare }) {
  return `(() => {
    try {
      ${consent == null ? "localStorage.removeItem('healthstore_analytics_consent');" : `localStorage.setItem('healthstore_analytics_consent', ${JSON.stringify(consent)});`}
      localStorage.setItem('healthstore-compare-basket', ${JSON.stringify(JSON.stringify(compare ?? []))});
    } catch (e) {}
  })();`
}

async function newContext(browser, { javaScriptEnabled, gate, consent, compare }) {
  const context = await browser.newContext({
    javaScriptEnabled,
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 1,
  })
  if (gate) {
    await context.addCookies([
      { name: GATE_COOKIE, value: GATE_TOKEN, url: baseURL },
    ])
  }
  if (javaScriptEnabled) {
    await context.addInitScript(initScript({ consent, compare }))
  }
  return context
}

async function gotoSettled(page, url) {
  let lastError
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45_000 })
      // Let a client redirect (for example an unfinished journey step) finish
      // before the next route starts, or it aborts that navigation.
      await page.waitForTimeout(700)
      return response
    } catch (err) {
      lastError = err
      const message = err instanceof Error ? err.message : String(err)
      const retryable = message.includes('interrupted') || message.includes('Timeout') || message.includes('ERR_ABORTED')
      if (!retryable || attempt === 2) throw err
      await page.goto('about:blank', { timeout: 10_000 }).catch(() => {})
    }
  }
  throw lastError
}

async function capturePage(page, route) {
  const url = new URL(route.path, baseURL).toString()
  const response = await gotoSettled(page, url)
  try {
    await page.locator('h1, main, body').first().waitFor({ state: 'attached', timeout: 15_000 })
  } catch {
    /* record whatever rendered */
  }
  await page.waitForTimeout(400)
  const title = await page.title()
  let h1 = ''
  try {
    h1 = (await page.locator('h1').first().innerText({ timeout: 2000 })).trim()
  } catch {
    h1 = ''
  }
  const meta = {
    path: route.path,
    group: route.group,
    kind: route.kind,
    note: route.note ?? '',
    requestedUrl: url,
    finalUrl: page.url(),
    status: response?.status() ?? null,
    title,
    h1,
  }
  return { meta }
}

async function shoot(page, stateDir, width, meta) {
  await page.setViewportSize({ width, height: 900 })
  await page.waitForTimeout(350)
  let tree = ''
  try {
    tree = await page.locator('body').ariaSnapshot()
  } catch (err) {
    tree = `accessibility snapshot failed: ${err instanceof Error ? err.message : String(err)}`
  }
  const stem = path.join(stateDir, String(width))
  await page.screenshot({ path: `${stem}.png`, fullPage: true })
  fs.writeFileSync(`${stem}.a11y.yml`, tree)
  writeJson(`${stem}.json`, { ...meta, width })
}

async function runState(browser, { id, javaScriptEnabled, gate, consent, compare, widths, routes }) {
  const context = await newContext(browser, { javaScriptEnabled, gate, consent, compare })
  const results = []
  for (const route of routes) {
    const slug = routeSlug(route.path)
    const stateDir = path.join(outDir, slug, id)
    ensureDir(stateDir)
    const page = await context.newPage()
    process.stdout.write(`${id} ${route.path}\n`)
    try {
      const { meta } = await capturePage(page, route)
      for (const width of widths) {
        await shoot(page, stateDir, width, { ...meta, state: id })
      }
      results.push({ path: route.path, state: id, ok: true, status: meta.status, finalUrl: meta.finalUrl, title: meta.title, h1: meta.h1 })
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      writeJson(path.join(stateDir, 'error.json'), { path: route.path, state: id, message })
      results.push({ path: route.path, state: id, ok: false, error: message })
      process.stderr.write(`FAIL ${id} ${route.path}: ${message}\n`)
    } finally {
      await page.close()
    }
  }
  await context.close()
  return results
}

async function main() {
  ensureDir(outDir)
  await waitForServer()
  const filter = process.env.BASELINE_FILTER
  const states = (process.env.BASELINE_STATES ?? 'all').split(',').map((s) => s.trim())
  const want = (id) => states.includes('all') || states.includes(id)
  let routes = baselineRoutes()
  const only = (process.env.BASELINE_PATHS ?? '').split(',').map((s) => s.trim()).filter(Boolean)
  if (only.length > 0) routes = routes.filter((r) => only.includes(r.path))
  else if (filter) {
    routes = routes.filter((r) => r.path === filter || (filter !== '/' && r.path.startsWith(filter.endsWith('/') ? filter : `${filter}/`)))
  }
  const browser = await chromium.launch({ headless: true })
  const index = []

  const gated = routes.filter((r) => r.path !== '/gate')
  const gateOnly = routes.filter((r) => r.path === '/gate')

  if (want('first-load')) {
    index.push(
      ...(await runState(browser, {
        id: 'first-load',
        javaScriptEnabled: true,
        gate: true,
        consent: null,
        compare: [],
        widths: WIDTHS,
        routes: gated,
      })),
    )
    index.push(
      ...(await runState(browser, {
        id: 'first-load',
        javaScriptEnabled: true,
        gate: false,
        consent: null,
        compare: [],
        widths: WIDTHS,
        routes: gateOnly,
      })),
    )
  }

  if (want('javascript-off')) {
    index.push(
      ...(await runState(browser, {
        id: 'javascript-off',
        javaScriptEnabled: false,
        gate: true,
        consent: null,
        compare: [],
        widths: JS_OFF_WIDTHS,
        routes: gated,
      })),
    )
    index.push(
      ...(await runState(browser, {
        id: 'javascript-off',
        javaScriptEnabled: false,
        gate: false,
        consent: null,
        compare: [],
        widths: JS_OFF_WIDTHS,
        routes: gateOnly,
      })),
    )
  }

  if (want('cookies-accepted') || want('cookies-rejected') || want('all')) {
    const cookieRoutes = routes.filter((r) => r.path === '/' || r.path === '/cookies')
    for (const [id, consent] of [
      ['cookies-accepted', 'analytics'],
      ['cookies-rejected', 'rejected'],
    ]) {
      if (!want(id)) continue
      index.push(
        ...(await runState(browser, {
          id,
          javaScriptEnabled: true,
          gate: true,
          consent,
          compare: [],
          widths: [1280],
          routes: cookieRoutes,
        })),
      )
    }
  }

  const comparePaths = new Set([
    '/',
    '/catalogue',
    '/catalogue/copd-and-pulmonary-rehab',
    '/compare',
    '/apps/mycopd',
    '/apps/luscii-copd',
    '/apps/myheart',
    '/apps/sleepio',
  ])
  const compareRoutes = routes.filter((r) => comparePaths.has(r.path))
  if (compareRoutes.length > 0 && (want('compare-one') || want('compare-full'))) {
    for (const [id, compare] of [
      ['compare-one', COMPARE_ONE],
      ['compare-full', COMPARE_FULL],
    ]) {
      if (!want(id)) continue
      index.push(
        ...(await runState(browser, {
          id,
          javaScriptEnabled: true,
          gate: true,
          consent: 'rejected',
          compare,
          widths: [1280],
          routes: compareRoutes,
        })),
      )
    }
  }

  if (want('form-errors')) {
    const flows = [
      {
        id: 'form-error',
        path: '/gate',
        group: 'public',
        gate: false,
        note: 'Wrong password',
        act: async (page) => {
          await page.locator('#gate-password').fill('not-the-password')
          await page.getByRole('button', { name: 'Continue' }).click()
          await page.getByRole('link', { name: 'The password is not correct' }).waitFor()
        },
      },
      {
        id: 'form-error',
        path: '/apps/mycopd/express-interest/details',
        group: 'expression-of-interest',
        gate: true,
        note: 'Empty details',
        act: async (page) => {
          await page.getByRole('button', { name: 'Continue' }).click()
          await page.getByRole('heading', { name: 'There is a problem' }).waitFor()
        },
      },
      {
        id: 'form-error',
        path: '/supplier-portal/sign-in',
        group: 'supplier-portal',
        gate: true,
        note: 'Empty email and password',
        act: async (page) => {
          await page.locator('#email').fill('')
          await page.locator('#password').fill('')
          await page.getByRole('button', { name: 'Sign in' }).click()
          await page.getByRole('heading', { name: 'There is a problem' }).waitFor()
        },
      },
      {
        id: 'form-error',
        path: '/supplier-portal/products/onboard/respira-cbt/product-details',
        group: 'supplier-portal',
        gate: true,
        note: 'Product name left blank. The portal is signed in first, because the question redirects to sign-in otherwise.',
        portalSignedIn: true,
        act: async (page) => {
          await page.locator('#a2-product-name').waitFor()
          await page.locator('#a2-product-name').fill('')
          await page.getByRole('button', { name: 'Save and Next' }).click()
          await page.getByRole('link', { name: 'Enter the name of your product' }).waitFor()
        },
      },
    ]
    for (const flow of flows) {
      const context = await newContext(browser, {
        javaScriptEnabled: true,
        gate: flow.gate,
        consent: 'rejected',
        compare: [],
      })
      if (flow.portalSignedIn) {
        await context.addInitScript(() => {
          localStorage.setItem(
            'hs-supplier-portal:state',
            JSON.stringify({ signedIn: { email: 'brandson.sanderson@aurora-health.example', at: '2026-11-16T12:00:00.000Z' } }),
          )
        })
      }
      const page = await context.newPage()
      const stateDir = path.join(outDir, routeSlug(flow.path), flow.id)
      ensureDir(stateDir)
      process.stdout.write(`${flow.id} ${flow.path}\n`)
      try {
        await gotoSettled(page, new URL(flow.path, baseURL).toString())
        await flow.act(page)
        await page.waitForTimeout(300)
        let h1 = ''
        try {
          h1 = (await page.locator('h1').first().innerText({ timeout: 2000 })).trim()
        } catch {
          h1 = ''
        }
        await shoot(page, stateDir, 1280, {
          path: flow.path,
          group: flow.group,
          kind: 'form-error',
          note: flow.note,
          requestedUrl: new URL(flow.path, baseURL).toString(),
          finalUrl: page.url(),
          status: 200,
          title: await page.title(),
          h1,
          state: flow.id,
        })
        index.push({ path: flow.path, state: flow.id, ok: true, finalUrl: page.url(), title: await page.title(), h1, note: flow.note })
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        writeJson(path.join(stateDir, 'error.json'), { path: flow.path, state: flow.id, message })
        index.push({ path: flow.path, state: flow.id, ok: false, error: message })
        process.stderr.write(`FAIL ${flow.id} ${flow.path}: ${message}\n`)
      } finally {
        await context.close()
      }
    }
  }

  if (want('alpha-line')) {
    index.push(
      ...(await runState(browser, {
        id: 'alpha-line',
        javaScriptEnabled: true,
        gate: true,
        consent: null,
        compare: [],
        widths: [1280, 320],
        routes: routes.filter((r) => r.path === '/'),
      })),
    )
  }

  if (want('signed-in')) {
    loadEnv({ path: path.join(root, '.env.local') })
    const password = process.env.SESSION_SECRET
    if (!password) throw new Error('SESSION_SECRET is missing from .env.local')
    const seal = await sealData(
      {
        isLoggedIn: true,
        accountKey: 'baseline',
        profileDisplayName: 'Baseline commissioner',
        profileOrganisationName: 'Shropshire, Telford and Wrekin ICB',
        profileRole: 'Commissioner',
      },
      { password },
    )
    const context = await newContext(browser, {
      javaScriptEnabled: true,
      gate: true,
      consent: 'rejected',
      compare: [],
    })
    await context.addCookies([
      { name: 'dtx-store-session', value: seal, url: baseURL },
    ])
    const signedInRoutes = routes.filter((r) => r.path === '/' || r.path === '/apps/mycopd')
    const page = await context.newPage()
    for (const route of signedInRoutes) {
      const stateDir = path.join(outDir, routeSlug(route.path), 'signed-in')
      ensureDir(stateDir)
      process.stdout.write(`signed-in ${route.path}\n`)
      try {
        await gotoSettled(page, new URL(route.path, baseURL).toString())
        let h1 = ''
        try {
          h1 = (await page.locator('h1').first().innerText({ timeout: 2000 })).trim()
        } catch {
          h1 = ''
        }
        const meta = {
          path: route.path,
          group: route.group,
          kind: route.kind,
          note: 'Authentication on, sealed session. There is no sign-in page in the app.',
          requestedUrl: new URL(route.path, baseURL).toString(),
          finalUrl: page.url(),
          status: 200,
          title: await page.title(),
          h1,
          state: 'signed-in',
        }
        await shoot(page, stateDir, 1280, meta)
        index.push({ path: route.path, state: 'signed-in', ok: true, finalUrl: page.url(), title: meta.title, h1 })
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        writeJson(path.join(stateDir, 'error.json'), { path: route.path, message })
        index.push({ path: route.path, state: 'signed-in', ok: false, error: message })
        process.stderr.write(`FAIL signed-in ${route.path}: ${message}\n`)
      }
    }
    const home = signedInRoutes.find((r) => r.path === '/')
    if (home) {
      const stateDir = path.join(outDir, 'home', 'ai-advisor-open')
      ensureDir(stateDir)
      process.stdout.write('ai-advisor-open /\n')
      try {
        await gotoSettled(page, new URL('/', baseURL).toString())
        await page.getByRole('button', { name: 'AI Advisor' }).click()
        await page.waitForTimeout(400)
        let h1 = ''
        try {
          h1 = (await page.locator('h1').first().innerText({ timeout: 2000 })).trim()
        } catch {
          h1 = ''
        }
        await shoot(page, stateDir, 1280, {
          path: '/',
          group: 'public',
          kind: 'static',
          note: 'AI advisor panel opened from the header.',
          requestedUrl: new URL('/', baseURL).toString(),
          finalUrl: page.url(),
          status: 200,
          title: await page.title(),
          h1,
          state: 'ai-advisor-open',
        })
        index.push({ path: '/', state: 'ai-advisor-open', ok: true, finalUrl: page.url(), title: await page.title(), h1 })
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        writeJson(path.join(stateDir, 'error.json'), { path: '/', message })
        index.push({ path: '/', state: 'ai-advisor-open', ok: false, error: message })
        process.stderr.write(`FAIL ai-advisor-open /: ${message}\n`)
      }
    }
    await context.close()
  }

  const redirectResults = []
  if (!filter && want('redirects')) {
    const context = await newContext(browser, {
      javaScriptEnabled: true,
      gate: true,
      consent: 'rejected',
      compare: [],
    })
    const page = await context.newPage()
    for (const probe of REDIRECT_PROBES) {
      const response = await page.goto(new URL(probe.from, baseURL).toString(), {
        waitUntil: 'domcontentloaded',
        timeout: 60_000,
      })
      const finalPath = new URL(page.url()).pathname
      redirectResults.push({
        from: probe.from,
        expected: probe.to,
        finalPath,
        status: response?.status() ?? null,
        ok: finalPath === probe.to,
      })
      process.stdout.write(`redirect ${probe.from} -> ${finalPath} ${finalPath === probe.to ? 'ok' : 'MISMATCH'}\n`)
    }
    await context.close()
  }
  await browser.close()

  const indexPath = path.join(outDir, 'index.json')
  let previous = { results: [], redirects: [] }
  try {
    previous = JSON.parse(fs.readFileSync(indexPath, 'utf8'))
  } catch {
    /* first capture */
  }
  const merged = new Map()
  for (const row of previous.results ?? []) merged.set(`${row.state} ${row.path}`, row)
  for (const row of index) merged.set(`${row.state} ${row.path}`, row)
  const redirectMap = new Map()
  for (const row of previous.redirects ?? []) redirectMap.set(row.from, row)
  for (const row of redirectResults) redirectMap.set(row.from, row)
  writeJson(indexPath, {
    capturedAt: new Date().toISOString(),
    baseURL,
    routeCount: baselineRoutes().length,
    widths: WIDTHS,
    results: [...merged.values()],
    redirects: [...redirectMap.values()],
  })

  const failed = index.filter((r) => !r.ok)
  const badRedirects = redirectResults.filter((r) => !r.ok)
  process.stdout.write(
    `done routes=${routes.length} captures=${index.length} failed=${failed.length} badRedirects=${badRedirects.length}\n`,
  )
  if (failed.length || badRedirects.length) process.exitCode = 1
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
