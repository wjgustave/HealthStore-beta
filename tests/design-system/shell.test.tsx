import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Footer } from '../../components/nhsuk/Footer'
import { Header } from '../../components/nhsuk/Header'
import { SkipLink } from '../../components/nhsuk/SkipLink'
import { PhaseBanner } from '../../components/govuk/PhaseBanner'
import { normaliseHtml } from './normalise'

function fixture(packageName: string, component: string, name: string) {
  const path = `node_modules/${packageName}/dist/${packageName === 'nhsuk-frontend' ? 'nhsuk' : 'govuk'}/components/${component}/fixtures.json`
  const data = JSON.parse(readFileSync(path, 'utf8')) as {
    fixtures: {
    name: string
    context?: Record<string, unknown>
    options?: Record<string, unknown>
    html: string
  }[]
  }
  const match = data.fixtures.find((item) => item.name === name)
  if (!match) throw new Error(`Missing fixture ${component} / ${name}`)
  return { ...match, props: match.context ?? match.options ?? {} }
}

function rendered(element: React.ReactElement) {
  return normaliseHtml(renderToStaticMarkup(element))
}

function propsOf(match: { props: Record<string, unknown> }) {
  return match.props as never
}

describe('shell markup matches the package fixtures', () => {
  it('renders the NHS skip link', () => {
    const skip = fixture('nhsuk-frontend', 'skip-link', 'default')
    expect(rendered(createElement(SkipLink))).toBe(normaliseHtml(skip.html))
  })

  it('renders the NHS header with a service name linked with the logo', () => {
    const header = fixture('nhsuk-frontend', 'header', 'with service name (linked with logo)')
    expect(rendered(createElement(Header, propsOf(header)))).toBe(normaliseHtml(header.html))
  })

  it('renders the NHS header with navigation', () => {
    const header = fixture('nhsuk-frontend', 'header', 'with navigation')
    expect(rendered(createElement(Header, propsOf(header)))).toBe(normaliseHtml(header.html))
  })

  it('renders the NHS footer with meta links', () => {
    const footer = fixture('nhsuk-frontend', 'footer', 'with meta links')
    expect(rendered(createElement(Footer, propsOf(footer)))).toBe(normaliseHtml(footer.html))
  })

  it('renders the GOV.UK phase banner', () => {
    const banner = fixture('govuk-frontend', 'phase-banner', 'default')
    expect(rendered(createElement(PhaseBanner, propsOf(banner)))).toBe(normaliseHtml(banner.html))
  })
})
