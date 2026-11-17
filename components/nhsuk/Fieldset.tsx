// Markup from nhsuk-frontend 10.7.2 components/fieldset/template.njk.

import type { ReactNode } from 'react'

export function Fieldset({
  legend,
  children,
}: {
  legend?: { heading?: string; text?: string; size?: string }
  children?: ReactNode
}) {
  const text = legend?.heading || legend?.text
  return (
    <fieldset className="nhsuk-fieldset">
      {text ? (
        <legend className={['nhsuk-fieldset__legend', legend?.size ? `nhsuk-fieldset__legend--${legend.size}` : ''].filter(Boolean).join(' ')}>
          {legend?.heading ? <h1 className="nhsuk-fieldset__heading">{text}</h1> : text}
        </legend>
      ) : null}
      {children}
    </fieldset>
  )
}
