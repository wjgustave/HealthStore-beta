/**
 * Before and after captures side by side (plan phase 6).
 *
 * Usage: node scripts/before-after.mjs
 * Reads docs/migration/baseline/index.json (813e42a) and docs/migration/after/index.json
 * (the rebuilt product, captured with CAPTURE_DIR=docs/migration/after CAPTURE_WIDTHS=320,1280)
 * and writes docs/migration/before-after/index.html. Open the file from the repository: images
 * and the NHS stylesheet are linked with relative paths.
 */
import fs from 'node:fs'
import path from 'node:path'
import { baselineRoutes, routeSlug } from './baseline-routes.mjs'

const root = process.cwd()
const outDir = path.join(root, 'docs/migration/before-after')
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))
const before = read('docs/migration/baseline/index.json')
const after = read('docs/migration/after/index.json')

const STATE_LABELS = {
  'first-load': 'First load',
  'javascript-off': 'JavaScript off',
  'cookies-accepted': 'Cookies accepted',
  'cookies-rejected': 'Cookies rejected',
  'compare-one': 'One product in compare',
  'compare-full': 'Four products in compare',
  'form-error': 'Form error',
  'alpha-line': 'Alpha line on',
  'signed-in': 'Signed in',
  'ai-advisor-open': 'AI advisor open',
}
const WIDTHS = [1280, 320]

const escape = (text) => String(text ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const key = (row) => `${row.state} ${row.path}`
const beforeRows = new Map(before.results.map((row) => [key(row), row]))
const afterRows = new Map(after.results.map((row) => [key(row), row]))
const exists = (dir, slug, state, width) => fs.existsSync(path.join(root, 'docs/migration', dir, slug, state, `${width}.png`))

/** Pages captured earlier that no longer exist. Their captures stay as history. */
const REMOVED = {
  '/catalogue/digital-therapeutics':
    'Removed on 25 November 2026. Each condition or pathway now has its own page at /catalogue/{pathway}, and this URL shows the page not found page. See docs/CATALOGUE_CONDITION_PAGES.md.',
}

const routes = [
  ...baselineRoutes(),
  ...Object.keys(REMOVED).map((p) => ({ path: p, group: 'removed', kind: 'removed' })),
]
const groups = [...new Set(routes.map((r) => r.group))]
const states = Object.keys(STATE_LABELS)

function figure(dir, slug, state, width, label) {
  if (!exists(dir, slug, state, width)) {
    return `<p class="nhsuk-body-s">${label}: no capture at ${width}px.</p>`
  }
  const src = `../${dir}/${slug}/${state}/${width}.png`
  return `<figure class="nhsuk-image nhsuk-u-margin-bottom-4">
  <a href="${src}"><img class="nhsuk-image__img" src="${src}" alt="${label}, ${width} pixels wide" loading="lazy"></a>
  <figcaption class="nhsuk-image__caption">${label}, ${width}px</figcaption>
</figure>`
}

function section(route) {
  const slug = routeSlug(route.path)
  const rows = states
    .map((state) => ({ state, before: beforeRows.get(`${state} ${route.path}`), after: afterRows.get(`${state} ${route.path}`) }))
    .filter((r) => r.before || r.after)
  if (!rows.length) {
    return `<section class="nhsuk-u-margin-bottom-7" id="${escape(slug)}">
<h2 class="nhsuk-heading-m"><code>${escape(route.path)}</code></h2>
<p class="nhsuk-body">No captures yet. This page was added after the last capture run.</p>
</section>`
  }
  const heading = rows.find((r) => r.after?.h1)?.after.h1 ?? rows.find((r) => r.before?.h1)?.before.h1 ?? ''
  const blocks = rows
    .map(({ state, before: b, after: a }) => {
      const widths = WIDTHS.filter((w) => exists('baseline', slug, state, w) || exists('after', slug, state, w))
      const notes = [
        b && !b.ok ? `Before: ${escape(b.error)}` : '',
        a && !a.ok ? `After: ${escape(a.error)}` : '',
        !a ? 'No after capture for this state.' : '',
      ].filter(Boolean)
      return `<h3 class="nhsuk-heading-s">${STATE_LABELS[state]}</h3>
${notes.map((n) => `<p class="nhsuk-body-s">${n}</p>`).join('\n')}
${widths
  .map(
    (w) => `<div class="nhsuk-grid-row">
  <div class="nhsuk-grid-column-one-half">${figure('baseline', slug, state, w, 'Before')}</div>
  <div class="nhsuk-grid-column-one-half">${figure('after', slug, state, w, 'After')}</div>
</div>`,
  )
  .join('\n')}`
    })
    .join('\n')
  return `<section class="nhsuk-u-margin-bottom-7" id="${escape(slug)}">
<h2 class="nhsuk-heading-m"><code>${escape(route.path)}</code></h2>
${heading ? `<p class="nhsuk-body">Heading: ${escape(heading)}</p>` : ''}
${REMOVED[route.path] ? `<p class="nhsuk-body">${escape(REMOVED[route.path])}</p>` : ''}
${blocks}
</section>`
}

const contents = groups
  .map(
    (group) => `<h3 class="nhsuk-heading-s">${escape(group)}</h3>
<ul class="nhsuk-list">
${routes
  .filter((r) => r.group === group)
  .map((r) => `<li><a href="#${escape(routeSlug(r.path))}">${escape(r.path)}</a></li>`)
  .join('\n')}
</ul>`,
  )
  .join('\n')

const html = `<!doctype html>
<html lang="en" class="nhsuk-template">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Before and after – NHS HealthStore design-system rebuild</title>
<link rel="stylesheet" href="../../../public/DS/assets/nhsuk.css">
<link rel="stylesheet" href="../../../public/DS/assets/app.css">
</head>
<body class="nhsuk-template__body">
<div class="nhsuk-width-container">
<main class="nhsuk-main-wrapper" id="maincontent">
<h1 class="nhsuk-heading-xl">Before and after</h1>
<p class="nhsuk-lede-text">Every captured route and state, before the rebuild (<code>813e42a</code>) and after it, at 1280 and 320 pixels.</p>
<p class="nhsuk-body">Before: captured ${escape(before.capturedAt)}. After: captured ${escape(after.capturedAt)}. Select an image to open it at full size. Images are full-page screenshots.</p>
<details class="nhsuk-details">
<summary class="nhsuk-details__summary"><span class="nhsuk-details__summary-text">Routes</span></summary>
<div class="nhsuk-details__text">${contents}</div>
</details>
${routes.map(section).join('\n')}
</main>
</div>
</body>
</html>
`

fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'index.html'), html)
console.log(`Wrote ${path.relative(root, path.join(outDir, 'index.html'))} for ${routes.length} routes`)
