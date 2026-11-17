// Markup from nhsuk-frontend 10.7.2 components/pagination/template.njk.

const ARROW_LEFT =
  'M10.7 6.3c.4.4.4 1 0 1.4L7.4 11H19a1 1 0 0 1 0 2H7.4l3.3 3.3c.4.4.4 1 0 1.4a1 1 0 0 1-1.4 0l-5-5A1 1 0 0 1 4 12c0-.3.1-.5.3-.7l5-5a1 1 0 0 1 1.4 0Z'
const ARROW_RIGHT =
  'm14.7 6.3 5 5c.2.2.3.4.3.7 0 .3-.1.5-.3.7l-5 5a1 1 0 0 1-1.4-1.4l3.3-3.3H5a1 1 0 0 1 0-2h11.6l-3.3-3.3a1 1 0 1 1 1.4-1.4Z'

function PageLink({
  direction,
  label,
  href,
}: {
  direction: 'prev' | 'next'
  label: string
  href: string
}) {
  const previous = direction === 'prev'
  return (
    <li className={previous ? 'nhsuk-pagination-item--previous' : 'nhsuk-pagination-item--next'}>
      <a className={`nhsuk-pagination__link nhsuk-pagination__link--${direction}`} href={href} rel={previous ? 'prev' : 'next'}>
        <span className="nhsuk-pagination__title">
          {previous ? 'Previous' : 'Next'}
          <span className="nhsuk-u-visually-hidden"> page</span>
        </span>
        <span className="nhsuk-u-visually-hidden">:</span>
        <span className="nhsuk-pagination__page">{label}</span>
        <svg
          className={previous ? 'nhsuk-icon nhsuk-icon--arrow-left' : 'nhsuk-icon nhsuk-icon--arrow-right'}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          focusable="false"
          aria-hidden="true"
        >
          <path d={previous ? ARROW_LEFT : ARROW_RIGHT} />
        </svg>
      </a>
    </li>
  )
}

export function Pagination({
  previous,
  next,
}: {
  previous?: { label: string; href: string }
  next?: { label: string; href: string }
}) {
  return (
    <nav className="nhsuk-pagination" role="navigation" aria-label="Pagination">
      <ul className="nhsuk-list nhsuk-pagination__list">
        {previous ? <PageLink direction="prev" label={previous.label} href={previous.href} /> : null}
        {next ? <PageLink direction="next" label={next.label} href={next.href} /> : null}
      </ul>
    </nav>
  )
}
