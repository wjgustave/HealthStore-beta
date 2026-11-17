// Markup from nhsuk-frontend 10.7.2 components/back-link/template.njk.
import Link from 'next/link'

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
    <Link className="nhsuk-back-link" href={href}>
      {visuallyHiddenText ? (
        <span className="nhsuk-u-visually-hidden">{visuallyHiddenText} </span>
      ) : null}
      {text}
    </Link>
  )
}
