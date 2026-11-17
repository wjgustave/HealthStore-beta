import type { ReactNode } from 'react'

// Markup from nhsuk-frontend 10.7.2 components/details/template.njk.
// Expander is the same component with the expander class. NHS 10.7.2 has no
// separate expander component.

export function Details({
  summary,
  text,
  html,
  open,
  expander,
  children,
}: {
  summary?: { text?: string } | string
  text?: string
  html?: string
  open?: boolean
  expander?: boolean
  children?: ReactNode
}) {
  const summaryText = typeof summary === 'string' ? summary : summary?.text
  const className = expander ? 'nhsuk-details nhsuk-expander' : 'nhsuk-details'
  return (
    <details className={className} open={open || undefined}>
      <summary className="nhsuk-details__summary">
        <span className="nhsuk-details__summary-text">{summaryText}</span>
      </summary>
      <div className="nhsuk-details__text">
        {html ? <span dangerouslySetInnerHTML={{ __html: html }} /> : text}
        {children}
      </div>
    </details>
  )
}
