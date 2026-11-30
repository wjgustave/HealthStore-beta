import type { MouseEvent } from 'react'

// Markup from nhsuk-frontend 10.7.2 components/action-link/template.njk.

const ARROW =
  'M12 2a10 10 0 0 0-10 9h11.7l-4-4a1 1 0 0 1 1.5-1.4l5.6 5.7a1 1 0 0 1 0 1.4l-5.6 5.7a1 1 0 0 1-1.5 0 1 1 0 0 1 0-1.4l4-4H2A10 10 0 1 0 12 2z'

export function ActionLink({
  text,
  href = '#',
  onClick,
}: {
  text: string
  href?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}) {
  return (
    <a className="nhsuk-action-link" href={href} onClick={onClick}>
      <svg
        className="nhsuk-icon nhsuk-icon--arrow-right-circle"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        focusable="false"
        aria-hidden="true"
      >
        <path d={ARROW} />
      </svg>
      <span className="nhsuk-action-link__text">{text}</span>
    </a>
  )
}
