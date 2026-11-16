// Markup from nhsuk-frontend 10.7.2 components/error-summary/template.njk.

export function ErrorSummary({
  heading,
  errorList = [],
}: {
  heading?: { text?: string } | string
  errorList?: { text: string; href: string }[]
}) {
  const headingText = typeof heading === 'string' ? heading : heading?.text
  return (
    <div className="nhsuk-error-summary" data-module="nhsuk-error-summary">
      <div role="alert">
        <h2 className="nhsuk-error-summary__heading">{headingText}</h2>
        <div className="nhsuk-error-summary__body">
          <ul className="nhsuk-list nhsuk-error-summary__list">
            {errorList.map((error) => (
              <li key={error.href}>
                <a href={error.href}>{error.text}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
