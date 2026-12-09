/**
 * Automated accessibility and HTML checks for plan section 13, items 5 and 8.
 * Needs the dev server on port 3002.
 *
 * Usage: node scripts/a11y-check.mjs [path...]
 * With no paths it checks every baseline route (scripts/baseline-routes.mjs) and the
 * interactive states captured in phase 0: form errors, compare, cookie choices and signed in.
 *
 * - axe-core, WCAG 2.0, 2.1 and 2.2 at levels A and AA, at 320px and 1280px.
 * - html-validate (html-validate:standard) on the HTML the server sends for each route.
 *
 * Results go to docs/migration/a11y/axe.json and docs/migration/a11y/html.json.
 * Exits 1 if any check finds a problem.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { config as loadEnv } from 'dotenv'
import { HtmlValidate } from 'html-validate'
import { sealData } from 'iron-session'
import { chromium } from 'playwright'
import { baselineRoutes } from './baseline-routes.mjs'

const require = createRequire(import.meta.url)
const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')

const baseURL = 'http://localhost:3002'
const GATE_COOKIE = 'hs-gate'
const GATE_TOKEN = 'hs-gate-ok-9c4e2b71a8'
const WIDTHS = [320, 1280]
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
const outDir = 'docs/migration/a11y'

/**
 * Findings that come from the design-system packages themselves. They are reported, kept in the
 * results and listed in docs/migration/EXCEPTIONS.md, but do not fail the run.
 */
const KNOWN = [
  {
    id: 'aria-allowed-attr',
    html: /class="nhsuk-radios__input"[^>]*aria-expanded=/,
    exception: 'E7',
  },
]
const isKnown = (violation, node) => KNOWN.some((k) => k.id === violation.id && k.html.test(node.html))
const CONCURRENCY = 3

const baseline = new Map(
  JSON.parse(fs.readFileSync('docs/migration/baseline/index.json', 'utf8'))
    .results.filter((r) => r.state === 'first-load')
    .map((r) => [r.path, r.status]),
)
const only = process.argv.slice(2)
const routes = only.length ? only : baselineRoutes().map((r) => r.path)
const checkStates = only.length === 0

const browser = await chromium.launch()

async function newContext({ width, gate = true, consent = 'rejected', compare = [], portal = true, session }) {
  const context = await browser.newContext({ viewport: { width, height: 900 } })
  if (gate) await context.addCookies([{ name: GATE_COOKIE, value: GATE_TOKEN, url: baseURL }])
  if (session) await context.addCookies([{ name: 'dtx-store-session', value: session, url: baseURL }])
  await context.addInitScript(
    ({ consent, compare, portal }) => {
      if (consent) localStorage.setItem('healthstore_analytics_consent', consent)
      localStorage.setItem('healthstore-compare-basket', JSON.stringify(compare))
      if (portal && location.pathname.startsWith('/supplier-portal') && !localStorage.getItem('hs-supplier-portal:state'))
        localStorage.setItem('hs-supplier-portal:state', JSON.stringify({ signedIn: { email: 'brandson.sanderson@aurora-health.example', at: '2026-11-16T12:00:00.000Z' } }))
    },
    { consent, compare, portal },
  )
  return context
}

async function runAxe(page) {
  await page.evaluate(axeSource)
  return page.evaluate(async (tags) => {
    const result = await window.axe.run(document, { runOnly: { type: 'tag', values: tags } })
    return result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.map((n) => ({ target: n.target.join(' '), html: n.html.slice(0, 200), summary: n.failureSummary })),
    }))
  }, TAGS)
}

/** The dev server can reload a page while it compiles a route for the first time, so a reload gets one retry. */
async function check(job) {
  const result = await checkOnce(job)
  return /Execution context was destroyed/.test(result.error ?? '') ? checkOnce(job) : result
}

/** One check: open the page in a fresh context, optionally act on it, then run axe. */
async function checkOnce({ route, state, width, contextOptions = {}, act }) {
  const context = await newContext({ width, ...contextOptions })
  const page = await context.newPage()
  try {
    const res = await page.goto(baseURL + route, { waitUntil: 'domcontentloaded', timeout: 45_000 })
    // Before the NHS header script runs, narrow screens show the navigation on one line past the
    // viewport (E9), so the check waits until the script has marked the header as ready.
    await page.waitForSelector('.nhsuk-header[data-nhsuk-header-init]', { state: 'attached', timeout: 30_000 }).catch(() => {})
    await page.waitForTimeout(1200)
    if (act) await act(page)
    const status = res?.status() ?? null
    const found = status === 200 ? await runAxe(page) : []
    const split = (keep) =>
      found.map((v) => ({ ...v, nodes: v.nodes.filter((n) => isKnown(v, n) !== keep) })).filter((v) => v.nodes.length)
    const violations = split(true)
    const known = split(false)
    const expected = baseline.get(route) ?? 200
    const finalPath = new URL(page.url()).pathname
    const bounced = finalPath === '/supplier-portal/sign-in' && !route.startsWith('/supplier-portal/sign-in')
    const result = { route, state, width, status, statusOk: status === expected, violations, known }
    return bounced ? { ...result, statusOk: false, error: `Redirected to ${finalPath}` } : result
  } catch (err) {
    return { route, state, width, status: null, statusOk: false, error: String(err).split('\n')[0], violations: [] }
  } finally {
    await context.close()
  }
}

async function pool(jobs) {
  const results = []
  let next = 0
  async function worker() {
    while (next < jobs.length) {
      const job = jobs[next++]
      const result = await check(job)
      const count = result.violations.reduce((n, v) => n + v.nodes.length, 0)
      const ok = result.statusOk && count === 0 && !result.error
      console.log(
        ok ? 'ok  ' : 'BAD ',
        `${result.width}`.padEnd(5),
        result.state.padEnd(17),
        result.route,
        result.error ?? (count ? result.violations.map((v) => `${v.id}×${v.nodes.length}`).join(' ') : ''),
        result.known?.length ? `(known: ${result.known.map((v) => v.id).join(' ')})` : '',
      )
      results.push(result)
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))
  return results
}

const jobs = []
for (const route of routes) {
  for (const width of WIDTHS) {
    jobs.push({ route, state: 'first-load', width, contextOptions: { gate: route !== '/gate', consent: null } })
  }
}

if (checkStates) {
  for (const route of ['/', '/cookies']) {
    jobs.push({ route, state: 'cookies-accepted', width: 1280, contextOptions: { consent: 'analytics' } })
  }
  const comparePaths = ['/', '/catalogue', '/catalogue/copd-and-pulmonary-rehab', '/compare', '/apps/mycopd', '/apps/luscii-copd', '/apps/myheart', '/apps/gro-health-heartbuddy']
  for (const route of comparePaths) {
    for (const [state, compare] of [
      ['compare-one', ['mycopd']],
      ['compare-full', ['mycopd', 'luscii-copd', 'wellinks']],
    ]) {
      for (const width of WIDTHS) jobs.push({ route, state, width, contextOptions: { compare } })
    }
  }
  const formErrors = [
    {
      route: '/gate',
      contextOptions: { gate: false },
      act: async (page) => {
        await page.locator('#gate-password').fill('not-the-password')
        await page.getByRole('button', { name: 'Continue' }).click()
        await page.getByRole('link', { name: 'The password is not correct' }).waitFor()
      },
    },
    {
      route: '/apps/mycopd/express-interest/details',
      act: async (page) => {
        await page.getByRole('button', { name: 'Continue' }).click()
        await page.getByRole('heading', { name: 'There is a problem' }).waitFor()
      },
    },
    {
      route: '/supplier-portal/sign-in',
      contextOptions: { portal: false },
      act: async (page) => {
        await page.locator('#email').fill('')
        await page.locator('#password').fill('')
        await page.getByRole('button', { name: 'Sign in' }).click()
        await page.getByRole('heading', { name: 'There is a problem' }).waitFor()
      },
    },
    {
      route: '/supplier-portal/products/onboard/respira-cbt/product-details',
      act: async (page) => {
        await page.locator('#a2-product-name').fill('')
        await page.getByRole('button', { name: 'Save and Next' }).click()
        await page.getByRole('link', { name: 'Enter the name of your product' }).waitFor()
      },
    },
  ]
  for (const flow of formErrors) for (const width of WIDTHS) jobs.push({ ...flow, state: 'form-error', width })

  loadEnv({ path: '.env.local', quiet: true })
  if (process.env.SESSION_SECRET) {
    const session = await sealData(
      {
        isLoggedIn: true,
        accountKey: 'a11y-check',
        profileDisplayName: 'Check commissioner',
        profileOrganisationName: 'Shropshire, Telford and Wrekin ICB',
        profileRole: 'Commissioner',
      },
      { password: process.env.SESSION_SECRET },
    )
    for (const route of ['/', '/apps/mycopd']) jobs.push({ route, state: 'signed-in', width: 1280, contextOptions: { session } })
  }
}

const axeResults = await pool(jobs)
await browser.close()

const validator = new HtmlValidate({ extends: ['html-validate:standard'] })
const htmlResults = []
for (const route of routes) {
  const res = await fetch(baseURL + route, { headers: { cookie: `${GATE_COOKIE}=${route === '/gate' ? '' : GATE_TOKEN}` }, redirect: 'manual' })
  if (res.status !== 200) continue
  const report = await validator.validateString(await res.text())
  const messages = report.results.flatMap((r) => r.messages).map((m) => ({ rule: m.ruleId, message: m.message, line: m.line, selector: m.selector }))
  if (messages.length) console.log('HTML', route, messages.map((m) => `${m.rule}: ${m.message}`).slice(0, 4).join(' | '))
  htmlResults.push({ route, valid: messages.length === 0, messages })
}

fs.mkdirSync(outDir, { recursive: true })
const sort = (a, b) => a.route.localeCompare(b.route) || a.state.localeCompare(b.state) || a.width - b.width
fs.writeFileSync(path.join(outDir, 'axe.json'), `${JSON.stringify({ tags: TAGS, widths: WIDTHS, results: axeResults.sort(sort) }, null, 2)}\n`)
fs.writeFileSync(path.join(outDir, 'html.json'), `${JSON.stringify({ preset: 'html-validate:standard', results: htmlResults }, null, 2)}\n`)

const axeBad = axeResults.filter((r) => !r.statusOk || r.error || r.violations.length)
const htmlBad = htmlResults.filter((r) => !r.valid)
console.log(`axe: ${axeResults.length - axeBad.length} of ${axeResults.length} checks clean`)
const knownCount = axeResults.filter((r) => r.known?.length).length
if (knownCount) console.log(`axe: ${knownCount} checks have known design-system findings (see EXCEPTIONS.md)`)
console.log(`html: ${htmlResults.length - htmlBad.length} of ${htmlResults.length} pages valid`)
process.exit(axeBad.length || htmlBad.length ? 1 : 0)
