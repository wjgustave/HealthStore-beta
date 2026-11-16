// Markup from nhsuk-frontend 10.7.2 components/breadcrumb/template.njk.
// The template always renders a back link to the last item.

export type BreadcrumbItem = {
  href?: string
  text: string
}

export function Breadcrumb({
  items = [],
  ariaLabel = 'Breadcrumb',
}: {
  items?: BreadcrumbItem[]
  ariaLabel?: string
}) {
  const linked = items.filter((item) => item.href)
  const last = items[items.length - 1]
  return (
    <nav className="nhsuk-breadcrumb" aria-label={ariaLabel}>
      <ol className="nhsuk-breadcrumb__list">
        {linked.map((item) => (
          <li className="nhsuk-breadcrumb__list-item" key={`${item.href}-${item.text}`}>
            <a className="nhsuk-breadcrumb__link" href={item.href}>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
      {last ? (
        <a className="nhsuk-back-link" href={last.href || '#'}>
          <span className="nhsuk-u-visually-hidden">Back to </span>
          {last.text}
        </a>
      ) : null}
    </nav>
  )
}
