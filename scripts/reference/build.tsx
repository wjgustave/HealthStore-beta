/**
 * Rebuilds the reference sites in public/DS, public/templates and public/sitemap
 * from the product's own wrappers, exceptions and stylesheets (plan section 6.3).
 *
 * Usage: npx tsx scripts/reference/build.tsx
 */
import './react-global'
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { type ComponentType, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import * as sass from 'sass'
import { baselineRoutes, CATALOGUE_PATHWAYS, PRODUCTS } from '../baseline-routes.mjs'
import { COMPANY_SECTIONS, COMPANY_TASK } from '@/lib/supplierCompany'
import { ALL_TASKS, SERVICE_NAME } from '@/lib/supplierOnboarding'
import { PRODUCT_PAGE_SECTIONS } from '@/lib/supplierProductPage'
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
import { ErrorMessage } from '@/components/nhsuk/ErrorMessage'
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
import PdpSectionNav from '@/components/PdpSectionNav'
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
import { CookieBanner } from '@/components/govuk/CookieBanner'
import { PhaseBanner } from '@/components/govuk/PhaseBanner'
import BeforeAfterImpact from '@/components/exceptions/charts/BeforeAfterImpact'
import HorizontalBarChart from '@/components/exceptions/charts/HorizontalBarChart'
import PathwayDiagram from '@/components/exceptions/PathwayDiagram'
import ProductVideos from '@/components/exceptions/ProductVideos'

const root = process.cwd()
const DS = join(root, 'public/DS')
const TEMPLATES = join(root, 'public/templates')
const SITEMAP = join(root, 'public/sitemap')

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = ComponentType<any>
type Source = 'NHS' | 'GOV.UK restyled' | 'Exception'
type Fixture = { name: string; context?: Record<string, unknown>; options?: Record<string, unknown> }

function fixture(pkg: 'nhsuk' | 'govuk', component: string, name: string): Record<string, unknown> {
  const packageName = pkg === 'nhsuk' ? 'nhsuk-frontend' : 'govuk-frontend'
  const data = JSON.parse(
    readFileSync(join(root, `node_modules/${packageName}/dist/${pkg}/components/${component}/fixtures.json`), 'utf8'),
  ) as { fixtures: Fixture[] }
  const match = data.fixtures.find((item) => item.name === name)
  if (!match) throw new Error(`Missing fixture ${component} / ${name}`)
  return match.context ?? match.options ?? {}
}

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path, out)
    else if (/\.tsx?$/.test(name)) out.push(path)
  }
  return out
}

const productFiles = [...walk(join(root, 'app')), ...walk(join(root, 'components'))]
  .map((file) => relative(root, file))
  .filter((file) => !/^components\/ai\//.test(file) && !/__tests__/.test(file))

const blockClass: Record<string, string> = { images: 'nhsuk-image', tables: 'nhsuk-table' }

/** Product files that import the entry's module or write its block class directly in markup. */
function usedIn(entry: Pick<Entry, 'module' | 'slug' | 'source'>): string[] {
  const imports = new RegExp(`from ['"]@/${entry.module.replace(/[/.]/g, '\\$&')}['"]`)
  const prefix = entry.source === 'NHS' ? 'nhsuk' : entry.source === 'GOV.UK restyled' ? 'govuk' : null
  const block = prefix && (blockClass[entry.slug] ?? `${prefix}-${entry.slug}`)
  const writes = block ? new RegExp(`${block}(?![\\w-])`) : null
  return productFiles.filter((file) => {
    if (file === `${entry.module}.tsx`) return false
    const source = readFileSync(join(root, file), 'utf8')
    return imports.test(source) || (writes?.test(source) ?? false)
  })
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const html = (node: ReactNode) => renderToStaticMarkup(<>{node}</>)

type Entry = {
  name: string
  slug: string
  source: Source
  module: string
  description: string
  examples: { variant: string; node: ReactNode }[]
}

function nhs(name: string, slug: string, module: string, Component: AnyComponent, fixtures: string[], description: string): Entry {
  return {
    name,
    slug,
    source: 'NHS',
    module,
    description,
    examples: fixtures.map((variant) => ({ variant, node: <Component {...fixture('nhsuk', slug, variant)} /> })),
  }
}

const components: Entry[] = [
  nhs('Action link', 'action-link', 'components/nhsuk/ActionLink', ActionLink, ['default'], 'A prominent link to the next step.'),
  nhs('Back link', 'back-link', 'components/nhsuk/BackLink', BackLink, ['default'], 'Returns to the previous step of a journey. Rendered through Next Link.'),
  nhs('Breadcrumb', 'breadcrumb', 'components/nhsuk/Breadcrumb', Breadcrumb, ['default'], 'Shows where the page sits in the site.'),
  {
    ...nhs('Button', 'button', 'components/nhsuk/Button', Button, ['default', 'secondary'], 'Main actions use the brand variant (D1).'),
    examples: [
      { variant: 'brand (main action, D1)', node: <Button text="Get commissioning support" variant="brand" type="button" /> },
      { variant: 'secondary', node: <Button text="Add to compare" variant="secondary" type="button" /> },
      { variant: 'reverse (on the hero)', node: <Button text="Browse the catalogue" variant="reverse" type="button" /> },
    ],
  },
  nhs('Card', 'card', 'components/nhsuk/Card', Card, ['clickable', 'secondary'], 'Product cards, case studies and grouped content.'),
  nhs('Character count', 'character-count', 'components/nhsuk/CharacterCount', CharacterCount, ['default'], 'Long answers with a limit.'),
  nhs('Checkboxes', 'checkboxes', 'components/nhsuk/Checkboxes', Checkboxes, ['default'], 'Multiple-answer questions.'),
  nhs('Contents list', 'contents-list', 'components/nhsuk/ContentsList', ContentsList, ['default'], 'Contents of the supplier product page preview.'),
  nhs('Date input', 'date-input', 'components/nhsuk/DateInput', DateInput, ['default'], 'Dates in supplier questions.'),
  nhs('Details', 'details', 'components/nhsuk/Details', Details, ['default'], 'Chart tables, text-only descriptions and optional detail.'),
  nhs('Do and don\u2019t list', 'do-dont-list', 'components/nhsuk/DoDontList', DoDontList, ['default'], 'Guidance articles.'),
  nhs('Error message', 'error-message', 'components/nhsuk/ErrorMessage', ErrorMessage, ['default'], 'Field-level errors.'),
  nhs('Error summary', 'error-summary', 'components/nhsuk/ErrorSummary', ErrorSummary, ['default'], 'Every form with errors. The page title gains "Error: ".'),
  nhs('Fieldset', 'fieldset', 'components/nhsuk/Fieldset', Fieldset, ['default'], 'Groups related questions.'),
  nhs('File upload', 'file-upload', 'components/nhsuk/FileUpload', FileUpload, ['default'], 'Supplier document uploads.'),
  nhs('Hero', 'hero', 'components/nhsuk/Hero', Hero, ['default'], 'The home page introduction.'),
  nhs('Hint', 'hint', 'components/nhsuk/Hint', Hint, ['default'], 'Extra help for a question.'),
  nhs('Images', 'images', 'components/nhsuk/Images', Images, ['default'], 'Editorial images with captions.'),
  nhs('Inset text', 'inset-text', 'components/nhsuk/InsetText', InsetText, ['default'], 'Highlighted notes inside content.'),
  nhs('Notification banner', 'notification-banner', 'components/nhsuk/NotificationBanner', NotificationBanner, ['default'], 'The NHS notification banner. The product does not show one.'),
  nhs('Pagination', 'pagination', 'components/nhsuk/Pagination', Pagination, ['default'], 'Previous and next pages.'),
  nhs('Panel', 'panel', 'components/nhsuk/Panel', Panel, ['default'], 'Confirmation pages.'),
  nhs('Password input', 'password-input', 'components/nhsuk/PasswordInput', PasswordInput, ['default'], 'Supplier sign-in.'),
  nhs('Radios', 'radios', 'components/nhsuk/Radios', Radios, ['default'], 'Single-answer questions.'),
  nhs('Search input', 'search-input', 'components/nhsuk/SearchInput', SearchInput, ['default'], 'Search fields.'),
  nhs('Select', 'select', 'components/nhsuk/Select', Select, ['default'], 'Country, enhanced with accessible-autocomplete.'),
  nhs('Summary list', 'summary-list', 'components/nhsuk/SummaryList', SummaryList, ['default', 'with actions'], 'Check answers pages and product facts.'),
  nhs('Table', 'tables', 'components/nhsuk/Table', Table, ['default'], 'Comparisons, registers and chart equivalents.'),
  nhs('Tabs', 'tabs', 'components/nhsuk/Tabs', Tabs, ['default'], 'Switching between views of the same content.'),
  nhs('Tag', 'tag', 'components/nhsuk/Tag', Tag, ['default'], 'Statuses and labels. Colours follow the NHS tag set (D2).'),
  nhs('Task list', 'task-list', 'components/nhsuk/TaskList', TaskList, ['default'], 'Supplier onboarding.'),
  nhs('Text input', 'input', 'components/nhsuk/Input', Input, ['default', 'with error message, without heading'], 'Single-line answers.'),
  nhs('Textarea', 'textarea', 'components/nhsuk/Textarea', Textarea, ['default'], 'Multi-line answers.'),
  nhs('Warning callout', 'warning-callout', 'components/nhsuk/WarningCallout', WarningCallout, ['default'], 'Important warnings, such as limited-view products.'),
  {
    name: 'Cookie banner',
    slug: 'cookie-banner',
    source: 'GOV.UK restyled',
    module: 'components/govuk/CookieBanner',
    description: 'NHS has no cookie banner. Restyled through GOV.UK settings; buttons stay GOV.UK green.',
    examples: [{ variant: 'default', node: <CookieBanner {...fixture('govuk', 'cookie-banner', 'default')} /> }],
  },
  {
    name: 'Phase banner',
    slug: 'phase-banner',
    source: 'GOV.UK restyled',
    module: 'components/govuk/PhaseBanner',
    description: 'Shows that the service is in alpha. The NHS environment banner names a deployment, not a phase.',
    examples: [{ variant: 'default', node: <PhaseBanner tag={{ text: 'Alpha' }} text="This is a new service." /> }],
  },
]

const steps = {
  current: [
    { id: 'a', label: 'Hospital discharge with paper checklist' },
    { id: 'b', label: 'Verbal inhaler training' },
  ],
  future: [
    { id: 'c', label: 'Digital discharge bundle', change: 'changed' as const },
    { id: 'd', label: 'In-app inhaler training', change: 'added' as const },
  ],
}

const exceptions: Entry[] = [
  {
    name: 'Impact charts (E4)',
    slug: 'impact-charts',
    source: 'Exception',
    module: 'components/exceptions/charts/BeforeAfterImpact',
    description: 'No chart component exists in either system. Bars are hidden from assistive technology; figures are text and a table.',
    examples: [
      {
        variant: 'before and after, reduction cut',
        node: (
          <BeforeAfterImpact
            variant="cut"
            title="GP appointments"
            todayLabel="Today"
            todayValue={33500}
            withLabel="With myCOPD"
            withValue={28726}
            delta={4774}
            deltaLabel="fewer GP appointments per year"
          />
        ),
      },
      {
        variant: 'horizontal bars',
        node: (
          <HorizontalBarChart
            ariaLabel="Admissions avoided"
            rows={[
              { label: 'Low estimate', value: 120 },
              { label: 'High estimate', value: 180 },
            ]}
          />
        ),
      },
    ],
  },
  {
    name: 'Pathway diagram (E5)',
    slug: 'pathway-diagram',
    source: 'Exception',
    module: 'components/exceptions/PathwayDiagram',
    description: 'Compares two pathways. Steps are ordered lists, changes are tags, and a text version sits in details.',
    examples: [{ variant: 'default', node: <PathwayDiagram productName="myCOPD" currentSteps={steps.current} futureSteps={steps.future} /> }],
  },
  {
    name: 'Side navigation (E16)',
    slug: 'side-navigation',
    source: 'Exception',
    module: 'components/PdpSectionNav',
    description:
      "A copy of the NHS service manual's side navigation for a product's section pages. No package publishes one. The heading labels the nav and the current link has aria-current.",
    examples: [
      {
        variant: 'current page',
        node: (
          <PdpSectionNav
            title="myCOPD"
            currentHref="/apps/mycopd/assurance"
            sections={[
              { id: 'how-it-helps', label: 'myCOPD', href: '/apps/mycopd' },
              { id: 'assurance', label: 'Assurance', href: '/apps/mycopd/assurance' },
              { id: 'implementation', label: 'Implementation', href: '/apps/mycopd/implementation' },
            ]}
          />
        ),
      },
    ],
  },
  {
    name: 'Video embeds (E6)',
    slug: 'video-embeds',
    source: 'Exception',
    module: 'components/exceptions/ProductVideos',
    description: 'No video component exists. Each embed has a title and a link to the video.',
    examples: [
      {
        variant: 'card',
        node: <ProductVideos videos={[{ youtube_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', title: 'Example video' }]} />,
      },
    ],
  },
]

function page({
  title,
  body,
  section,
  beforeContent = '',
}: {
  title: string
  body: string
  section: string
  /** The NHS template's beforeContent block: a breadcrumb or back link, before main. */
  beforeContent?: string
}) {
  const shell = html(
    <>
      <SkipLink />
      <Header
        service={{ text: 'NHS HealthStore reference', href: '/DS/index.html' }}
        navigation={{
          items: [
            { href: '/DS/index.html', text: 'Components', current: section === 'DS' },
            { href: '/templates/index.html', text: 'Templates', current: section === 'templates' },
            { href: '/sitemap/index.html', text: 'Sitemap', current: section === 'sitemap' },
            { href: '/DS/whats-new.html', text: 'What changed', current: section === 'whats-new' },
          ],
        }}
      />
    </>,
  )
  const footer = html(<Footer copyright={{ text: 'NHS HealthStore reference' }} />)
  return `<!DOCTYPE html>
<html lang="en" class="nhsuk-template">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} – NHS HealthStore reference</title>
<link rel="stylesheet" href="/DS/assets/nhsuk.css">
<link rel="stylesheet" href="/DS/assets/govuk.css">
<link rel="stylesheet" href="/DS/assets/app.css">
</head>
<body class="nhsuk-template__body">
<script>document.body.className += ' js-enabled nhsuk-frontend-supported govuk-frontend-supported'</script>
${shell}
<div class="nhsuk-width-container">
${beforeContent}
<main class="nhsuk-main-wrapper" id="maincontent">
${body}
</main>
</div>
${footer}
<script type="module">
import { initAll } from '/DS/assets/nhsuk-frontend.min.js'
initAll()
</script>
</body>
</html>
`
}

function write(path: string, contents: string) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, contents)
}

function entryPage(entry: Entry) {
  const users = usedIn(entry)
  return page({
    title: entry.name,
    section: 'DS',
    body: html(
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-full">
          <BackLink href="/DS/index.html" text="All components" />
          <h1 className="nhsuk-heading-xl">{entry.name}</h1>
          <p className="nhsuk-lede-text">{entry.description}</p>
          <SummaryList
            rows={[
              { key: { text: 'Source' }, value: { text: entry.source } },
              { key: { text: 'Code' }, value: { text: `${entry.module}.tsx` } },
              { key: { text: 'Variants shown' }, value: { text: entry.examples.map((e) => e.variant).join(', ') } },
            ]}
          />
          {entry.examples.map((example) => (
            <section key={example.variant}>
              <h2 className="nhsuk-heading-m">{example.variant}</h2>
              {example.node}
            </section>
          ))}
          <h2 className="nhsuk-heading-m">Where it is used</h2>
          <p>Files that import the component or write its markup directly with the same classes.</p>
          {users.length ? (
            <ul className="nhsuk-list nhsuk-list--bullet">
              {users.map((file) => (
                <li key={file}>
                  <code>{file}</code>
                </li>
              ))}
            </ul>
          ) : (
            <p>No product file uses it yet. It stays in the component layer for future screens.</p>
          )}
        </div>
      </div>,
    ),
  })
}

function buildDS() {
  rmSync(DS, { recursive: true, force: true })
  const compile = (file: string) =>
    sass.compile(join(root, file), { loadPaths: [join(root, 'node_modules')], style: 'compressed', quietDeps: true, silenceDeprecations: ['import'] })
      .css
  write(join(DS, 'assets/nhsuk.css'), compile('app/styles/nhsuk.scss'))
  write(join(DS, 'assets/govuk.css'), compile('app/styles/govuk.scss'))
  write(join(DS, 'assets/app.css'), compile('app/styles/app.scss'))
  copyFileSync(join(root, 'node_modules/nhsuk-frontend/dist/nhsuk/nhsuk-frontend.min.js'), join(DS, 'assets/nhsuk-frontend.min.js'))

  for (const entry of [...components, ...exceptions]) write(join(DS, `components/${entry.slug}.html`), entryPage(entry))

  const group = (source: Source) =>
    [...components, ...exceptions]
      .filter((entry) => entry.source === source)
      .map((entry) => ({ entry, users: usedIn(entry).length }))

  write(
    join(DS, 'index.html'),
    page({
      title: 'Components',
      section: 'DS',
      body: html(
        <>
          <h1 className="nhsuk-heading-xl">Components in the NHS HealthStore</h1>
          <p className="nhsuk-lede-text">
            Every component the product uses, rendered from the product&rsquo;s own code with its compiled stylesheets. NHS.UK
            frontend 10.7.2 first, GOV.UK Frontend 6.6.0 restyled to NHS only where NHS has no component, and recorded exceptions.
          </p>
          {(['NHS', 'GOV.UK restyled', 'Exception'] as Source[]).map((source) => (
            <section key={source}>
              <h2 className="nhsuk-heading-l">{source}</h2>
              <table className="nhsuk-table">
                <caption className="nhsuk-table__caption nhsuk-u-visually-hidden">{source} components</caption>
                <thead className="nhsuk-table__head">
                  <tr className="nhsuk-table__row">
                    <th className="nhsuk-table__header" scope="col">
                      Component
                    </th>
                    <th className="nhsuk-table__header nhsuk-table__header--numeric" scope="col">
                      Files that use it
                    </th>
                  </tr>
                </thead>
                <tbody className="nhsuk-table__body">
                  {group(source).map(({ entry, users }) => (
                    <tr className="nhsuk-table__row" key={entry.slug}>
                      <td className="nhsuk-table__cell">
                        <a className="nhsuk-link" href={`/DS/components/${entry.slug}.html`}>
                          {entry.name}
                        </a>
                      </td>
                      <td className="nhsuk-table__cell nhsuk-table__cell--numeric">{users}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </>,
      ),
    }),
  )

  const record = readFileSync(join(root, 'docs/migration/RECORD.md'), 'utf8').split('\n## Screen inventories')[0]
  const exceptionsLog = readFileSync(join(root, 'docs/migration/EXCEPTIONS.md'), 'utf8')
  const markdown = (source: string) =>
    html(
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="nhsuk-heading-xl">{children}</h1>,
          h2: ({ children }) => <h2 className="nhsuk-heading-l">{children}</h2>,
          h3: ({ children }) => <h3 className="nhsuk-heading-m">{children}</h3>,
          a: ({ children, href }) => (
            <a className="nhsuk-link" href={href}>
              {children}
            </a>
          ),
          ul: ({ children }) => <ul className="nhsuk-list nhsuk-list--bullet">{children}</ul>,
          table: ({ children }) => (
            <div className="nhsuk-table-responsive">
              <table className="nhsuk-table">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="nhsuk-table__head">{children}</thead>,
          tbody: ({ children }) => <tbody className="nhsuk-table__body">{children}</tbody>,
          tr: ({ children }) => <tr className="nhsuk-table__row">{children}</tr>,
          th: ({ children }) => (
            <th className="nhsuk-table__header" scope="col">
              {children}
            </th>
          ),
          td: ({ children }) => <td className="nhsuk-table__cell">{children}</td>,
        }}
      >
        {source}
      </ReactMarkdown>,
    )
  write(
    join(DS, 'whats-new.html'),
    page({
      title: 'What changed',
      section: 'whats-new',
      body: `${markdown(record)}\n${markdown(exceptionsLog.replace(/^# /, '## '))}`,
    }),
  )
}

function buildTemplates() {
  rmSync(TEMPLATES, { recursive: true, force: true })
  const twoThirds = (node: ReactNode) => (
    <div className="nhsuk-grid-row">
      <div className="nhsuk-grid-column-two-thirds">{node}</div>
    </div>
  )
  const templates: { slug: string; title: string; pattern: string; beforeContent?: ReactNode; node: ReactNode }[] = [
    {
      slug: 'content-page',
      title: 'Content page',
      pattern: 'Resource articles, about and cookies',
      beforeContent: <Breadcrumb {...fixture('nhsuk', 'breadcrumb', 'default')} />,
      node: twoThirds(
        <>
          <h1 className="nhsuk-heading-xl">Embedding digital therapeutics into a pathway</h1>
          <p className="nhsuk-lede-text">How to plan a pathway change before you commission a product.</p>
          <InsetText {...fixture('nhsuk', 'inset-text', 'default')} />
          <h2 className="nhsuk-heading-l">Before you start</h2>
          <p>Agree who owns the pathway and how you will measure the change.</p>
          <DoDontList {...fixture('nhsuk', 'do-dont-list', 'default')} headingLevel={2} />
          <Details {...fixture('nhsuk', 'details', 'default')} />
        </>,
      ),
    },
    {
      slug: 'form-page',
      title: 'Form page (one thing per page)',
      pattern: 'Expression of interest steps and supplier questions',
      node: twoThirds(
        <>
          <BackLink href="#" />
          <ErrorSummary {...fixture('nhsuk', 'error-summary', 'default')} />
          <Radios {...fixture('nhsuk', 'radios', 'default')} />
          <Button text="Continue" variant="brand" />
        </>,
      ),
    },
    {
      slug: 'check-answers',
      title: 'Check answers',
      pattern: 'Expression of interest and supplier portal check answers',
      node: twoThirds(
        <>
          <BackLink href="#" />
          <h1 className="nhsuk-heading-l">Check your answers before sending</h1>
          <SummaryList {...fixture('nhsuk', 'summary-list', 'with actions')} />
          <Button text="Send" variant="brand" />
        </>,
      ),
    },
    {
      slug: 'confirmation',
      title: 'Confirmation',
      pattern: 'After a submission or a data clear',
      node: twoThirds(
        <>
          <Panel {...fixture('nhsuk', 'panel', 'default')} />
          <h2 className="nhsuk-heading-m">What happens next</h2>
          <p>The supplier will contact you within 5 working days.</p>
        </>,
      ),
    },
    {
      slug: 'task-list',
      title: 'Task list',
      pattern: 'Supplier onboarding',
      node: twoThirds(
        <>
          <h1 className="nhsuk-heading-l">Add a product</h1>
          <TaskList {...fixture('nhsuk', 'task-list', 'default')} />
        </>,
      ),
    },
    {
      slug: 'hub',
      title: 'Hub',
      pattern: 'Guidance and resources, catalogue landing and supplier dashboard',
      node: (
        <>
          <h1 className="nhsuk-heading-xl">Guidance and resources</h1>
          <ul className="nhsuk-grid-row nhsuk-card-group">
            {['Preparing to recommend', 'During the appointment', 'Training and guidance'].map((title) => (
              <li className="nhsuk-grid-column-one-third nhsuk-card-group__item" key={title}>
                <Card {...fixture('nhsuk', 'card', 'clickable')} heading={title} />
              </li>
            ))}
          </ul>
        </>
      ),
    },
  ]

  for (const template of templates) {
    write(
      join(TEMPLATES, `${template.slug}.html`),
      page({
        title: template.title,
        section: 'templates',
        beforeContent: template.beforeContent ? html(template.beforeContent) : '',
        body: html(template.node),
      }),
    )
  }
  write(
    join(TEMPLATES, 'index.html'),
    page({
      title: 'Templates',
      section: 'templates',
      body: html(
        <>
          <h1 className="nhsuk-heading-xl">Page templates</h1>
          <p className="nhsuk-lede-text">One example of each page pattern used in the product, built from the product&rsquo;s wrappers.</p>
          <SummaryList
            rows={templates.map((template) => ({
              key: { text: template.title },
              value: { text: template.pattern },
              actions: { items: [{ href: `/templates/${template.slug}.html`, text: 'View', visuallyHiddenText: template.title }] },
            }))}
          />
        </>,
      ),
    }),
  )
}

function buildSitemap() {
  rmSync(SITEMAP, { recursive: true, force: true })
  const baseline = new Map(
    (JSON.parse(readFileSync(join(root, 'docs/migration/baseline/index.json'), 'utf8')) as {
      results: { path: string; state: string; h1?: string }[]
    }).results
      .filter((r) => r.state === 'first-load')
      .map((r) => [r.path, r.h1 ?? '']),
  )
  const routes = baselineRoutes() as { path: string; group: string; note?: string }[]
  const pageNotes = JSON.parse(readFileSync(join(root, 'scripts/reference/sitemap-on.json'), 'utf8')) as Record<string, string[]>
  const heading = (name: string) => name.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())

  // Product pages are the same for every product. Show the pattern once, as the old sitemap did
  // with [slug], and link it to one real example. [product] does the same for supplier product pages.
  const patternFor = (path: string) => {
    const app = path.match(/^\/apps\/([^/?]+)(.*)$/)
    if (app && (PRODUCTS as string[]).includes(app[1])) {
      return { key: `/apps/[slug]${app[2]}`, href: `/apps/${PRODUCTS[0]}${app[2]}` }
    }
    const portal = path.match(/^(\/supplier-portal\/(?:products\/onboard|products\/manage|published\/products)\/)([^/?]+)(.*)$/)
    if (portal) return { key: `${portal[1]}[product]${portal[3]}`, href: path }
    if (path.startsWith('/suppliers/')) return { key: '/suppliers/[supplier]', href: path }
    if ((CATALOGUE_PATHWAYS as string[]).some((slug) => path === `/catalogue/${slug}`)) {
      return { key: '/catalogue/[pathway]', href: `/catalogue/${CATALOGUE_PATHWAYS[0]}` }
    }
    return { key: path, href: path }
  }
  const genericCaption = (text: string) =>
    ['myCOPD', 'Luscii for COPD', 'Luscii', 'myHeart', 'Gro Health HeartBuddy', 'Sleepio'].reduce((caption, name) => caption.replaceAll(name, '{product}'), text)

  // Signed-out captures show the sign-in heading on every portal page. Use the heading the page
  // shows once someone is signed in, with {product} standing in for a product name.
  const portalHeading = (key: string): string | undefined => {
    const fixed: Record<string, string> = {
      '/supplier-portal': 'Dashboard',
      '/supplier-portal/sign-in': 'Sign in to the Supplier portal',
      '/supplier-portal/account': 'Account management',
      '/supplier-portal/clear-data': 'Clear data?',
      '/supplier-portal/company': 'Company information',
      '/supplier-portal/contact': 'Contact',
      '/supplier-portal/products': 'Product management',
      '/supplier-portal/products/manage': 'Manage products',
      '/supplier-portal/products/onboard': 'Product onboarding',
      '/supplier-portal/published': 'Published pages',
      '/supplier-portal/published/supplier': 'Supplier page',
      '/supplier-portal/published/supplier/check-answers': 'Check your answers before submitting',
      '/supplier-portal/published/supplier/confirmation': 'Page published',
      '/supplier-portal/statuses': 'Statuses',
      '/supplier-portal/products/onboard/[product]': SERVICE_NAME,
      '/supplier-portal/products/onboard/[product]/check-answers': 'Check your answers before submitting',
      '/supplier-portal/products/onboard/[product]/confirmation': '{product} has been onboarded',
      '/supplier-portal/products/manage/[product]': 'Product information',
      '/supplier-portal/products/manage/[product]/check-answers': 'Check your answers before submitting',
      '/supplier-portal/products/manage/[product]/confirmation': 'Changes submitted',
      '/supplier-portal/published/products/[product]': 'Product page',
      '/supplier-portal/published/products/[product]/preview': 'Preview product page',
      '/supplier-portal/published/products/[product]/check-answers': 'Check your answers before publishing',
      '/supplier-portal/published/products/[product]/confirmation': 'Page published',
    }
    if (fixed[key]) return fixed[key]
    const companyQuestion = key.match(/^\/supplier-portal\/company\/questions\/(\d+)$/)
    if (companyQuestion) return COMPANY_TASK.questions[Number(companyQuestion[1]) - 1]?.label
    if (key.startsWith('/supplier-portal/company/check-answers')) return 'Check your answers before submitting'
    if (key.startsWith('/supplier-portal/company/confirmation')) {
      const section = new URL(key, 'http://local').searchParams.get('section')
      const title = COMPANY_SECTIONS.find((item) => item.id === section)?.title ?? 'Company information'
      return `${title} completed`
    }
    const task = key.match(/^\/supplier-portal\/products\/(?:onboard|manage)\/\[product\]\/([^/]+)$/)
    if (task && task[1] !== 'check-answers' && task[1] !== 'confirmation') {
      return ALL_TASKS.find((item) => item.slug === task[1])?.questions[0]?.label
    }
    const section = key.match(/^\/supplier-portal\/published\/products\/\[product\]\/([^/]+)$/)
    if (section && !['preview', 'check-answers', 'confirmation'].includes(section[1])) {
      return PRODUCT_PAGE_SECTIONS.find((item) => item.id === section[1])?.title('{product}')
    }
    return undefined
  }
  type SitemapEntry = { key: string; href: string; text: string; caption?: string }
  const entriesFor = (list: typeof routes): SitemapEntry[] => {
    const seen = new Map<string, SitemapEntry>()
    for (const route of list) {
      const pattern = patternFor(route.path)
      if (seen.has(pattern.key)) continue
      const h1 = baseline.get(pattern.href) || baseline.get(route.path)
      const portal = pattern.key.startsWith('/supplier-portal') ? portalHeading(pattern.key) : undefined
      if (pattern.key.startsWith('/supplier-portal') && !portal) {
        throw new Error(`Sitemap entry has no portal heading: ${pattern.key}`)
      }
      const caption =
        portal ?? (pattern.key === '/catalogue/[pathway]' ? 'Condition or pathway page' : h1 ? genericCaption(h1) : undefined)
      const home = pattern.key === '/'
      seen.set(pattern.key, {
        key: pattern.key,
        href: pattern.href,
        text: home ? '/index' : pattern.key,
        caption: home ? 'Home' : caption === '{product}' ? 'Product overview' : caption,
      })
    }
    return [...seen.values()]
  }

  // The supplier portal is one route group. Split it by area so the tab has sections to link to.
  const portalArea = (path: string) => {
    if (path.startsWith('/supplier-portal/company')) return 'company'
    if (path.includes('/products/onboard')) return 'product-onboarding'
    if (path.includes('/products/manage')) return 'manage-products'
    if (path.startsWith('/supplier-portal/published')) return 'published-pages'
    if (path.startsWith('/supplier-portal/products')) return 'products'
    return 'portal'
  }
  const portalHeadings: Record<string, string> = {
    portal: 'Sign in and account',
    company: 'Company',
    products: 'Products',
    'product-onboarding': 'Product onboarding',
    'manage-products': 'Manage products',
    'published-pages': 'Published pages',
  }

  const storeGroups = ['public', 'catalogue-and-compare', 'guidance-and-resources', 'product', 'expression-of-interest', 'not-found']
  const sectionsFor = (items: { id: string; title: string; entries: SitemapEntry[] }[]) => (
    <>
      {items.map((section) => (
        <section key={section.id} aria-labelledby={section.id}>
          <h2 className="nhsuk-heading-l" id={section.id}>
            {section.title}
          </h2>
          <ul className="nhsuk-list">
            {section.entries.map((entry) => {
              const notes = pageNotes[entry.key]
              if (!notes) throw new Error(`Sitemap entry has no "What's on this page": ${entry.key}`)
              return (
                <li className="nhsuk-u-margin-bottom-7" key={entry.key}>
                  <a className="nhsuk-link" href={entry.href}>
                    {entry.text}
                  </a>
                  {entry.caption ? ` — ${entry.caption}` : ''}
                  <Details summary="What's on this page">
                    <ul className="nhsuk-list nhsuk-list--bullet">
                      {notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </Details>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </>
  )

  const storeSections = storeGroups
    .map((group) => ({
      id: `sitemap-${group}`,
      title: heading(group),
      entries: entriesFor(routes.filter((route) => route.group === group)),
    }))
    .filter((section) => section.entries.length)
  const portalSections = Object.keys(portalHeadings)
    .map((area) => ({
      id: `sitemap-${area}`,
      title: portalHeadings[area],
      entries: entriesFor(routes.filter((route) => route.group === 'supplier-portal' && portalArea(route.path) === area)),
    }))
    .filter((section) => section.entries.length)

  write(
    join(SITEMAP, 'index.html'),
    page({
      title: 'Sitemap',
      section: 'sitemap',
      body: html(
        <>
          <h1 className="nhsuk-heading-xl">Sitemap</h1>
          <p className="nhsuk-lede-text">
            Pages from the route inventory (<code>scripts/baseline-routes.mjs</code>).
          </p>
          <p>
            Note: [slug] and [product] stand in for a product name for product specific pages, and [pathway] stands in
            for a condition or pathway name. Their links open an example.
          </p>
          <Tabs
            idPrefix="sitemap"
            items={[
              { label: 'Commissioning Store', panel: html(sectionsFor(storeSections)) },
              { label: 'Supplier Portal', panel: html(sectionsFor(portalSections)) },
            ]}
          />
        </>,
      ),
    }),
  )
}

buildDS()
buildTemplates()
buildSitemap()
console.log('Reference sites written to public/DS, public/templates and public/sitemap')
