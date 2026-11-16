// Markup from nhsuk-frontend 10.7.2 components/back-link/template.njk.

export function BackLink({
  text = 'Back',
  href = '#',
  visuallyHiddenText,
}: {
  text?: string
  href?: string
  visuallyHiddenText?: string
}) {
  return (
    <a className="nhsuk-back-link" href={href}>
      {visuallyHiddenText ? (
        <span className="nhsuk-u-visually-hidden">{visuallyHiddenText} </span>
      ) : null}
      {text}
    </a>
  )
}
