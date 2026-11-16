// Markup from nhsuk-frontend 10.7.2 components/card/template.njk.
// The default fixture's paragraph comes from a Nunjucks call block, so the
// golden tests use the clickable and secondary fixtures, which pass the
// description as an option.

export function Card({
  heading,
  description,
  href,
  clickable,
  variant,
}: {
  heading?: { text?: string; size?: string } | string
  description?: string
  href?: string
  clickable?: boolean
  variant?: 'secondary' | 'feature'
}) {
  const text = typeof heading === 'string' ? heading : heading?.text
  const size = typeof heading === 'object' ? heading?.size : undefined
  const className = ['nhsuk-card', clickable ? 'nhsuk-card--clickable' : '', variant ? `nhsuk-card--${variant}` : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div className={className}>
      <div className="nhsuk-card__content">
        <h2 className={['nhsuk-card__heading', size ? `nhsuk-heading-${size}` : ''].filter(Boolean).join(' ')}>
          {href ? (
            <a className="nhsuk-card__link" href={href}>
              {text}
            </a>
          ) : (
            text
          )}
        </h2>
        {description ? <p className="nhsuk-card__description">{description}</p> : null}
      </div>
    </div>
  )
}
