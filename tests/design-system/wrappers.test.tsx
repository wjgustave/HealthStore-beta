import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ActionLink } from '../../components/nhsuk/ActionLink'
import { BackLink } from '../../components/nhsuk/BackLink'
import { Breadcrumb } from '../../components/nhsuk/Breadcrumb'
import { Button } from '../../components/nhsuk/Button'
import { Checkboxes } from '../../components/nhsuk/Checkboxes'
import { Card } from '../../components/nhsuk/Card'
import { ContentsList } from '../../components/nhsuk/ContentsList'
import { Details } from '../../components/nhsuk/Details'
import { DoDontList } from '../../components/nhsuk/DoDontList'
import { ErrorSummary } from '../../components/nhsuk/ErrorSummary'
import { Input } from '../../components/nhsuk/Input'
import { InsetText } from '../../components/nhsuk/InsetText'
import { NotificationBanner } from '../../components/nhsuk/NotificationBanner'
import { Panel } from '../../components/nhsuk/Panel'
import { PasswordInput } from '../../components/nhsuk/PasswordInput'
import { Radios } from '../../components/nhsuk/Radios'
import { Tag } from '../../components/nhsuk/Tag'
import { WarningCallout } from '../../components/nhsuk/WarningCallout'
import { CookieBanner } from '../../components/govuk/CookieBanner'
import { normaliseHtml } from './normalise'

function fixture(packageName: 'nhsuk-frontend' | 'govuk-frontend', component: string, name: string) {
  const folder = packageName === 'nhsuk-frontend' ? 'nhsuk' : 'govuk'
  const data = JSON.parse(
    readFileSync(`node_modules/${packageName}/dist/${folder}/components/${component}/fixtures.json`, 'utf8'),
  ) as { fixtures: { name: string; context?: Record<string, unknown>; options?: Record<string, unknown>; html: string }[] }
  const match = data.fixtures.find((item) => item.name === name)
  if (!match) throw new Error(`Missing fixture ${component} / ${name}`)
  return match
}

function expectFixture(
  packageName: 'nhsuk-frontend' | 'govuk-frontend',
  component: string,
  name: string,
  Component: (props: Record<string, unknown>) => React.ReactElement,
) {
  const match = fixture(packageName, component, name)
  const props = (match.context ?? match.options ?? {}) as Record<string, unknown>
  const actual = normaliseHtml(renderToStaticMarkup(createElement(Component, props)))
  expect(actual).toBe(normaliseHtml(match.html))
}

describe('component wrappers match the package fixtures the product uses', () => {
  it('breadcrumb', () => expectFixture('nhsuk-frontend', 'breadcrumb', 'default', Breadcrumb))
  it('button', () => expectFixture('nhsuk-frontend', 'button', 'default', Button))
  it('button secondary', () => expectFixture('nhsuk-frontend', 'button', 'secondary', Button))
  it('card clickable', () => expectFixture('nhsuk-frontend', 'card', 'clickable', Card))
  it('card secondary', () => expectFixture('nhsuk-frontend', 'card', 'secondary', Card))
  it('tag', () => expectFixture('nhsuk-frontend', 'tag', 'default', Tag))
  it('inset text', () => expectFixture('nhsuk-frontend', 'inset-text', 'default', InsetText))
  it('warning callout', () => expectFixture('nhsuk-frontend', 'warning-callout', 'default', WarningCallout))
  it('details', () => expectFixture('nhsuk-frontend', 'details', 'default', Details))
  it('back link', () => expectFixture('nhsuk-frontend', 'back-link', 'default', BackLink))
  it('action link', () => expectFixture('nhsuk-frontend', 'action-link', 'default', ActionLink))
  it('contents list', () => expectFixture('nhsuk-frontend', 'contents-list', 'default', ContentsList))
  it('error summary', () => expectFixture('nhsuk-frontend', 'error-summary', 'default', ErrorSummary))
  it('notification banner', () => expectFixture('nhsuk-frontend', 'notification-banner', 'default', NotificationBanner))
  it('panel', () => expectFixture('nhsuk-frontend', 'panel', 'default', Panel))
  it('do list', () => expectFixture('nhsuk-frontend', 'do-dont-list', 'default', DoDontList))
  it('input', () => expectFixture('nhsuk-frontend', 'input', 'default', Input))
  it('input with error and no heading', () =>
    expectFixture('nhsuk-frontend', 'input', 'with error message, without heading', Input))
  it('password input', () => expectFixture('nhsuk-frontend', 'password-input', 'default', PasswordInput))
  it('password input with error', () =>
    expectFixture('nhsuk-frontend', 'password-input', 'with error message, without heading', PasswordInput))
  it('radios', () => expectFixture('nhsuk-frontend', 'radios', 'default', Radios))
  it('checkboxes', () => expectFixture('nhsuk-frontend', 'checkboxes', 'default', Checkboxes))
  it('cookie banner', () => expectFixture('govuk-frontend', 'cookie-banner', 'default', CookieBanner))
  it('cookie banner client-side', () =>
    expectFixture('govuk-frontend', 'cookie-banner', 'client-side implementation', CookieBanner))
})
