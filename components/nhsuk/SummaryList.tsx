// Markup from nhsuk-frontend 10.7.2 components/summary-list/template.njk.

type TextHtml = { text?: string; html?: string }

type SummaryAction = { href: string; text: string; visuallyHiddenText?: string }

type SummaryRow = {
  key?: TextHtml
  value?: TextHtml
  actions?: { items?: SummaryAction[] }
}

function Value({ value, className }: { value?: TextHtml; className: string }) {
  if (value?.html) return <dd className={className} dangerouslySetInnerHTML={{ __html: value.html }} />
  return <dd className={className}>{value?.text}</dd>
}

export function SummaryList({ rows = [] }: { rows?: SummaryRow[] }) {
  return (
    <dl className="nhsuk-summary-list">
      {rows.map((row, index) => (
        <div className="nhsuk-summary-list__row" key={row.key?.text || index}>
          <dt className="nhsuk-summary-list__key">{row.key?.text}</dt>
          <Value value={row.value} className="nhsuk-summary-list__value" />
          {row.actions?.items?.length ? (
            <dd className="nhsuk-summary-list__actions">
              {row.actions.items.map((action) => (
                <a className="nhsuk-link" href={action.href} key={action.href + action.text}>
                  {action.text}
                  {action.visuallyHiddenText ? (
                    <span className="nhsuk-u-visually-hidden"> {action.visuallyHiddenText}</span>
                  ) : null}
                </a>
              ))}
            </dd>
          ) : null}
        </div>
      ))}
    </dl>
  )
}
