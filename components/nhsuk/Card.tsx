// Markup from nhsuk-frontend 10.7.2 components/card/template.njk.
// The default fixture's paragraph comes from a Nunjucks call block, so the
// golden tests use the clickable and secondary fixtures, which pass the
// description as an option.

export function Card({
  heading,
  description,
  href,
  ariaLabel,
  clickable,
  variant,
  headingLevel = 2,
}: {
  heading?: { text?: string; size?: string } | string
  description?: string
  href?: string
  ariaLabel?: string
  clickable?: boolean
  variant?: 'secondary' | 'feature'
  headingLevel?: 2 | 3
}) {
  const text = typeof heading === 'string' ? heading : heading?.text
  const size = typeof heading === 'object' ? heading?.size : undefined
  const className = ['nhsuk-card', clickable ? 'nhsuk-card--clickable' : '', variant ? `nhsuk-card--${variant}` : '']
    .filter(Boolean)
    .join(' ')
  const Heading = headingLevel === 3 ? 'h3' : 'h2'

  return (
    <div className={className}>
      <div className="nhsuk-card__content">
        <Heading className={['nhsuk-card__heading', size ? `nhsuk-heading-${size}` : ''].filter(Boolean).join(' ')}>
          {href ? (
            <a className="nhsuk-card__link" href={href} aria-label={ariaLabel}>
              {text}
            </a>
          ) : (
            text
          )}
        </Heading>
        {description ? <p className="nhsuk-card__description">{description}</p> : null}
      </div>
    </div>
  )
}
