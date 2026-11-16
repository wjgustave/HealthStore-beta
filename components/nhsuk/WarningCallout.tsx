// Markup from nhsuk-frontend 10.7.2 components/warning-callout.
// The template renders an nhsuk-card nhsuk-card--warning.

export function WarningCallout({
  heading,
  text,
}: {
  heading?: { text?: string } | string
  text?: string
}) {
  const headingText = typeof heading === 'string' ? heading : heading?.text
  return (
    <div className="nhsuk-card nhsuk-card--warning">
      <div className="nhsuk-card__content">
        {headingText ? <h3 className="nhsuk-card__heading">{headingText}</h3> : null}
        {text ? <p className="nhsuk-card__description">{text}</p> : null}
      </div>
    </div>
  )
}
