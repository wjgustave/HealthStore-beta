/**
 * Visual comparison for plan section 13, item 7.
 *
 * Usage: npm run check:visual (runs after npm run reference, which compiles public/DS/assets).
 *
 * For every NHS wrapper with a golden test, the package fixture is rendered twice in Chromium at 320px and 1280px:
 * - the package's own markup with the package's own stylesheet and script (nhsuk-frontend.min.css and .min.js);
 * - the wrapper's markup with the product's compiled stylesheets (nhsuk.css and app.css) and the same script.
 * Font files are blocked on both sides, so both fall back to Arial and only layout, colour and spacing are compared.
 * The two screenshots must be identical. Differences are saved to docs/migration/a11y/visual/ for review.
 *
 * GOV.UK components are left out: they are restyled to NHS on purpose, so they differ from the GOV.UK package.
 */
import './react-global'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement, type ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { chromium } from 'playwright'
import { ActionLink } from '@/components/nhsuk/ActionLink'
import { BackLink } from '@/components/nhsuk/BackLink'
import { Breadcrumb } from '@/components/nhsuk/Breadcrumb'
import { Button } from '@/components/nhsuk/Button'
import { Card } from '@/components/nhsuk/Card'
import { CharacterCount } from '@/components/nhsuk/CharacterCount'
import { Checkboxes } from '@/components/nhsuk/Checkboxes'
import { ContentsList } from '@/components/nhsuk/ContentsList'
import { DateInput } from '@/components/nhsuk/DateInput'
import { Details } from '@/components/nhsuk/Details'
import { DoDontList } from '@/components/nhsuk/DoDontList'
import { ErrorSummary } from '@/components/nhsuk/ErrorSummary'
import { Fieldset } from '@/components/nhsuk/Fieldset'
import { FileUpload } from '@/components/nhsuk/FileUpload'
import { Footer } from '@/components/nhsuk/Footer'
import { Header } from '@/components/nhsuk/Header'
import { Hero } from '@/components/nhsuk/Hero'
import { Hint } from '@/components/nhsuk/Hint'
import { Images } from '@/components/nhsuk/Images'
import { Input } from '@/components/nhsuk/Input'
import { InsetText } from '@/components/nhsuk/InsetText'
import { NotificationBanner } from '@/components/nhsuk/NotificationBanner'
import { Pagination } from '@/components/nhsuk/Pagination'
import { Panel } from '@/components/nhsuk/Panel'
import { PasswordInput } from '@/components/nhsuk/PasswordInput'
import { Radios } from '@/components/nhsuk/Radios'
import { SearchInput } from '@/components/nhsuk/SearchInput'
import { Select } from '@/components/nhsuk/Select'
import { SkipLink } from '@/components/nhsuk/SkipLink'
import { SummaryList } from '@/components/nhsuk/SummaryList'
import { Table } from '@/components/nhsuk/Table'
import { Tabs } from '@/components/nhsuk/Tabs'
import { Tag } from '@/components/nhsuk/Tag'
import { TaskList } from '@/components/nhsuk/TaskList'
import { Textarea } from '@/components/nhsuk/Textarea'
import { WarningCallout } from '@/components/nhsuk/WarningCallout'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = ComponentType<any>

const root = process.cwd()
const nhsDist = join(root, 'node_modules/nhsuk-frontend/dist/nhsuk')
const outDir = join(root, 'docs/migration/a11y/visual')
const ORIGIN = 'http://visual.test'
const WIDTHS = [320, 1280]

const pairs: [string, string, AnyComponent][] = [
  ['action-link', 'default', ActionLink],
  ['back-link', 'default', BackLink],
  ['breadcrumb', 'default', Breadcrumb],
  ['button', 'default', Button],
  ['button', 'secondary', Button],
  ['card', 'clickable', Card],
  ['card', 'secondary', Card],
  ['character-count', 'default', CharacterCount],
  ['checkboxes', 'default', Checkboxes],
  ['contents-list', 'default', ContentsList],
  ['date-input', 'default', DateInput],
  ['details', 'default', Details],
  ['do-dont-list', 'default', DoDontList],
  ['error-summary', 'default', ErrorSummary],
  ['fieldset', 'default', Fieldset],
  ['file-upload', 'default', FileUpload],
  ['footer', 'with meta links', Footer],
  ['header', 'with navigation', Header],
  ['header', 'with service name (linked with logo)', Header],
  ['hero', 'default', Hero],
  ['hint', 'default', Hint],
  ['images', 'default', Images],
  ['input', 'default', Input],
  ['input', 'with error message, without heading', Input],
  ['inset-text', 'default', InsetText],
  ['notification-banner', 'default', NotificationBanner],
  ['pagination', 'default', Pagination],
  ['panel', 'default', Panel],
  ['password-input', 'default', PasswordInput],
  ['password-input', 'with error message, without heading', PasswordInput],
  ['radios', 'default', Radios],
  ['search-input', 'default', SearchInput],
  ['select', 'default', Select],
  ['skip-link', 'default', SkipLink],
  ['summary-list', 'default', SummaryList],
  ['summary-list', 'with actions', SummaryList],
  ['tables', 'default', Table],
  ['tabs', 'default', Tabs],
  ['tag', 'default', Tag],
  ['task-list', 'default', TaskList],
  ['textarea', 'default', Textarea],
  ['warning-callout', 'default', WarningCallout],
]

type Fixture = { name: string; context?: Record<string, unknown>; options?: Record<string, unknown>; html: string }

function fixture(component: string, name: string): Fixture {
  const data = JSON.parse(readFileSync(join(nhsDist, 'components', component, 'fixtures.json'), 'utf8')) as { fixtures: Fixture[] }
  const match = data.fixtures.find((item) => item.name === name)
  if (!match) throw new Error(`Missing fixture ${component} / ${name}`)
  return match
}

const page = (styles: string[], body: string) => `<!doctype html>
<html lang="en" class="nhsuk-template">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${styles.map((href) => `<link rel="stylesheet" href="${href}">`).join('\n')}
</head>
<body class="nhsuk-template__body">
<script>document.body.className += ' js-enabled' + ('noModule' in HTMLScriptElement.prototype ? ' nhsuk-frontend-supported' : '');</script>
<div class="nhsuk-width-container"><div class="nhsuk-main-wrapper">${body}</div></div>
<script type="module">import { initAll } from '/package.js'; initAll()</script>
</body>
</html>`

const files: Record<string, { path: string; type: string }> = {
  '/package.css': { path: join(nhsDist, 'nhsuk-frontend.min.css'), type: 'text/css' },
  '/package.js': { path: join(nhsDist, 'nhsuk-frontend.min.js'), type: 'text/javascript' },
  '/product-nhsuk.css': { path: join(root, 'public/DS/assets/nhsuk.css'), type: 'text/css' },
  '/product-app.css': { path: join(root, 'public/DS/assets/app.css'), type: 'text/css' },
}

// Passed to the browser as source text, because tsx adds helpers to compiled functions that do not exist in the page.
const COUNT_DIFFERENT_PIXELS = `async ([a, b]) => {
  const load = (src) => new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.src = 'data:image/png;base64,' + src
  })
  const [ia, ib] = await Promise.all([load(a), load(b)])
  const w = Math.max(ia.width, ib.width)
  const h = Math.max(ia.height, ib.height)
  const read = (img) => {
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)
    return ctx.getImageData(0, 0, w, h).data
  }
  const da = read(ia)
  const db = read(ib)
  let count = 0
  for (let i = 0; i < da.length; i += 4) {
    if (da[i] !== db[i] || da[i + 1] !== db[i + 1] || da[i + 2] !== db[i + 2]) count++
  }
  return count
}`

async function main() {
  rmSync(outDir, { recursive: true, force: true })
  const browser = await chromium.launch()
  const results: { component: string; fixture: string; width: number; identical: boolean; differentPixels?: number }[] = []

  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: 800 }, deviceScaleFactor: 1 })
    const pages: Record<string, string> = {}
    await context.route(`${ORIGIN}/**`, async (route) => {
      const { pathname } = new URL(route.request().url())
      if (/\.(woff2?|ttf|otf)$/.test(pathname)) return route.abort()
      if (pages[pathname]) return route.fulfill({ body: pages[pathname], contentType: 'text/html' })
      const file = files[pathname]
      if (file) return route.fulfill({ body: readFileSync(file.path), contentType: file.type })
      return route.fulfill({ status: 404, body: '' })
    })
    await context.route(/^https?:\/\/(?!visual\.test)/, (route) => route.abort())

    for (const [component, name, Component] of pairs) {
      const match = fixture(component, name)
      const props = (match.context ?? match.options ?? {}) as Record<string, unknown>
      const ours = renderToStaticMarkup(createElement(Component, props))
      pages['/package.html'] = page(['/package.css'], match.html)
      pages['/product.html'] = page(['/product-nhsuk.css', '/product-app.css'], ours)

      const shoot = async (path: string) => {
        const tab = await context.newPage()
        await tab.goto(ORIGIN + path)
        await tab.waitForTimeout(150)
        const shot = await tab.screenshot({ fullPage: true })
        await tab.close()
        return shot
      }
      const expected = await shoot('/package.html')
      const actual = await shoot('/product.html')
      const identical = expected.equals(actual)
      const result: (typeof results)[number] = { component, fixture: name, width, identical }
      if (!identical) {
        const diff = await context.newPage()
        const images = JSON.stringify([expected.toString('base64'), actual.toString('base64')])
        result.differentPixels = (await diff.evaluate(`(${COUNT_DIFFERENT_PIXELS})(${images})`)) as number
        await diff.close()
        mkdirSync(outDir, { recursive: true })
        const stem = `${component}--${name.replace(/[^a-z0-9]+/gi, '-')}--${width}`
        writeFileSync(join(outDir, `${stem}--package.png`), expected)
        writeFileSync(join(outDir, `${stem}--product.png`), actual)
      }
      results.push(result)
      console.log(identical ? 'same' : 'DIFF', String(width).padEnd(5), component, `(${name})`, identical ? '' : `${result.differentPixels} pixels`)
    }
    await context.close()
  }

  await browser.close()
  mkdirSync(join(root, 'docs/migration/a11y'), { recursive: true })
  writeFileSync(join(root, 'docs/migration/a11y/visual.json'), `${JSON.stringify({ widths: WIDTHS, results }, null, 2)}\n`)
  const different = results.filter((r) => !r.identical)
  console.log(different.length ? `${different.length} of ${results.length} comparisons differ` : `all ${results.length} comparisons identical`)
  return different.length ? 1 : 0
}

void main().then((code) => process.exit(code))
