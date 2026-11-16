// Markup from nhsuk-frontend 10.7.2 components/panel/template.njk.

export function Panel({
  heading,
  text,
}: {
  heading?: { text?: string } | string
  text?: string
}) {
  const headingText = typeof heading === 'string' ? heading : heading?.text
  return (
    <div className="nhsuk-panel">
      <h1 className="nhsuk-panel__heading">{headingText}</h1>
      <div className="nhsuk-panel__body">{text}</div>
    </div>
  )
}
