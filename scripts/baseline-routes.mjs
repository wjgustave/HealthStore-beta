/**
 * Concrete URLs for the Phase 0 baseline (plan section 9).
 *
 * Static routes come from app/**\/page.tsx, skipping dynamic segments.
 * Dynamic routes are representative instances: the catalogue products
 * (mycopd, luscii-copd, myheart, and gro-health-heartbuddy),
 * the expression-of-interest journey on mycopd, and the supplier-portal
 * sample records in lib/supplierPortal.ts.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const appDir = path.join(root, 'app')

export const PRODUCTS = ['mycopd', 'luscii-copd', 'myheart', 'gro-health-heartbuddy']

/** Condition and pathway pages that have products (`lib/cataloguePathways.ts`). */
export const CATALOGUE_PATHWAYS = ['copd-and-pulmonary-rehab', 'cardiac-rehabilitation']
export const SPARSE_PRODUCT = ''

/** Section pages after the first. The first page, named after the product, is /apps/[slug]. */
export const PDP_SECTIONS = [
  'local-impact-and-value',
  'assurance',
  'implementation',
  'peer-and-patient-experience',
  'procurement',
  'get-in-touch',
  'resources',
]

export const EOI_STEPS = [
  '',
  '/verify',
  '/details',
  '/support',
  '/timing',
  '/check-answers',
  '/confirmation',
]

export const ONBOARDING_TASKS = [
  'product-details',
  'value-proposition',
  'clinical-safety',
  'data-protection',
  'technical-security',
  'interoperability',
  'usability-accessibility',
]

export const PUBLISHED_SECTIONS = [
  'the-problem',
  'how-it-helps',
  'publications',
  'implementation',
  'supplier-support',
  'nhs-experience',
  'case-studies',
  'resources',
]

/** Legacy paths that next.config.ts must keep redirecting. */
export const REDIRECT_PROBES = [
  { from: '/apps/mycopd/the-problem', to: '/apps/mycopd' },
  { from: '/apps/mycopd/local-impact', to: '/apps/mycopd/local-impact-and-value' },
  { from: '/apps/mycopd/local-value-worth', to: '/apps/mycopd/local-impact-and-value' },
  { from: '/apps/mycopd/nhs-experience', to: '/apps/mycopd/peer-and-patient-experience' },
  { from: '/apps/mycopd/how-to-buy', to: '/apps/mycopd/procurement' },
  { from: '/supplier-onboard', to: '/supplier-portal' },
  { from: '/supplier-onboard/anything', to: '/supplier-portal' },
]

function walk(dir, routes) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === 'api' || ent.name === 'styles') continue
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) {
      walk(full, routes)
      continue
    }
    if (ent.name !== 'page.tsx') continue
    const rel = path.relative(appDir, dir)
    const segments = rel === '' ? [] : rel.split(path.sep)
    if (segments.some((s) => s.startsWith('['))) continue
    const url = segments.length === 0 ? '/' : `/${segments.join('/')}`
    if (url === '/funding') continue
    routes.push(url)
  }
}

export function staticRoutes() {
  const routes = []
  walk(appDir, routes)
  routes.push('/this-page-does-not-exist')
  return [...new Set(routes)].sort((a, b) => a.localeCompare(b))
}

function groupFor(url) {
  if (url === '/this-page-does-not-exist') return 'not-found'
  if (url.startsWith('/supplier-portal')) return 'supplier-portal'
  if (url.includes('/express-interest')) return 'expression-of-interest'
  if (url.startsWith('/apps/')) return 'product'
  if (url.startsWith('/guidance-and-resources')) return 'guidance-and-resources'
  if (url.startsWith('/catalogue') || url === '/compare') return 'catalogue-and-compare'
  return 'public'
}

export function baselineRoutes() {
  const routes = staticRoutes().map((url) => ({
    path: url,
    group: groupFor(url),
    kind: url === '/this-page-does-not-exist' ? 'not-found' : 'static',
  }))

  for (const pathway of CATALOGUE_PATHWAYS) {
    routes.push({ path: `/catalogue/${pathway}`, group: 'catalogue-and-compare', kind: 'catalogue-pathway' })
  }

  for (const slug of PRODUCTS) {
    routes.push({
      path: `/apps/${slug}`,
      group: 'product',
      kind: 'product-overview',
      note: slug === SPARSE_PRODUCT ? 'sparse product' : 'rich product',
    })
    for (const section of PDP_SECTIONS) {
      routes.push({
        path: `/apps/${slug}/${section}`,
        group: 'product',
        kind: 'product-section',
      })
    }
  }

  routes.push({
    path: '/suppliers/my-mhealth-limited',
    group: 'catalogue-and-compare',
    kind: 'supplier',
    note: 'Captured on my mhealth. The same page exists for every supplier with products in the catalogue.',
  })

  for (const step of EOI_STEPS) {
    routes.push({
      path: `/apps/mycopd/express-interest${step}`,
      group: 'expression-of-interest',
      kind: 'eoi',
      note: 'Template captured on mycopd. The same pages exist for every product slug.',
    })
  }

  const formId = 'respira-cbt'
  const managedId = 'breathewell-copd'
  routes.push(
    { path: `/supplier-portal/products/onboard/${formId}`, group: 'supplier-portal', kind: 'onboard-task-list' },
    { path: `/supplier-portal/products/onboard/${formId}/check-answers`, group: 'supplier-portal', kind: 'onboard-check' },
    { path: `/supplier-portal/products/onboard/${formId}/confirmation`, group: 'supplier-portal', kind: 'onboard-confirmation' },
  )
  for (const task of ONBOARDING_TASKS) {
    routes.push({
      path: `/supplier-portal/products/onboard/${formId}/${task}`,
      group: 'supplier-portal',
      kind: 'onboard-question',
      note: 'First question of the task. Later steps are the same one-question template.',
    })
  }

  routes.push(
    { path: `/supplier-portal/products/manage/${managedId}`, group: 'supplier-portal', kind: 'manage-product' },
    { path: `/supplier-portal/products/manage/${managedId}/check-answers`, group: 'supplier-portal', kind: 'manage-check' },
    { path: `/supplier-portal/products/manage/${managedId}/confirmation`, group: 'supplier-portal', kind: 'manage-confirmation' },
  )
  for (const task of ONBOARDING_TASKS) {
    routes.push({
      path: `/supplier-portal/products/manage/${managedId}/${task}`,
      group: 'supplier-portal',
      kind: 'manage-question',
      note: 'First question of the task.',
    })
  }

  routes.push(
    { path: `/supplier-portal/published/products/${managedId}`, group: 'supplier-portal', kind: 'published-product' },
    { path: `/supplier-portal/published/products/${managedId}/preview`, group: 'supplier-portal', kind: 'published-preview' },
    { path: `/supplier-portal/published/products/${managedId}/check-answers`, group: 'supplier-portal', kind: 'published-check' },
    { path: `/supplier-portal/published/products/${managedId}/confirmation`, group: 'supplier-portal', kind: 'published-confirmation' },
  )
  for (const section of PUBLISHED_SECTIONS) {
    routes.push({
      path: `/supplier-portal/published/products/${managedId}/${section}`,
      group: 'supplier-portal',
      kind: 'published-section',
    })
  }

  routes.push(
    { path: '/supplier-portal/company/questions/1', group: 'supplier-portal', kind: 'company-question', note: 'First company question. Later steps share this template.' },
    { path: '/supplier-portal/company/check-answers?section=company-details', group: 'supplier-portal', kind: 'company-check' },
    { path: '/supplier-portal/company/confirmation?section=company-details', group: 'supplier-portal', kind: 'company-confirmation' },
  )

  return routes
}

export function routeSlug(urlPath) {
  const [pathname, query] = urlPath.split('?')
  const base = pathname === '/' ? 'home' : pathname.replace(/^\//, '').replace(/\//g, '__')
  if (!query) return base
  const q = query.replace(/[^a-z0-9=-]+/gi, '-').replace(/=/g, '_')
  return `${base}__${q}`
}
