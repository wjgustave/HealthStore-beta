// Markup from nhsuk-frontend 10.7.2 components/contents-list/template.njk.

export function ContentsList({
  items = [],
  ariaLabel = 'Pages in this guide',
}: {
  items?: { href?: string; text: string; current?: boolean }[]
  ariaLabel?: string
}) {
  return (
    <nav className="nhsuk-contents-list" role="navigation" aria-label={ariaLabel}>
      <h2 className="nhsuk-u-visually-hidden">Contents</h2>
      <ol className="nhsuk-contents-list__list">
        {items.map((item) =>
          item.current ? (
            <li className="nhsuk-contents-list__item" aria-current="page" key={item.text}>
              <span className="nhsuk-contents-list__current">{item.text}</span>
            </li>
          ) : (
            <li className="nhsuk-contents-list__item" key={`${item.href}-${item.text}`}>
              <a className="nhsuk-contents-list__link" href={item.href}>
                {item.text}
              </a>
            </li>
          ),
        )}
      </ol>
    </nav>
  )
}
