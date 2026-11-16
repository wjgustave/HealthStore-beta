// Markup from nhsuk-frontend 10.7.2 components/footer/template.njk.

export type FooterLink = {
  href: string
  text: string
}

export type FooterProps = {
  meta?: {
    visuallyHiddenText?: string
    items?: FooterLink[]
  }
  copyright?: {
    text?: string
  }
}

export function Footer({ meta, copyright }: FooterProps) {
  const items = meta?.items ?? []
  const copyrightText = copyright?.text ?? '© NHS England'

  return (
    <footer className="nhsuk-footer" role="contentinfo">
      <div className="nhsuk-width-container">
        <div className="nhsuk-footer__meta">
          {items.length > 0 ? (
            <>
              <h2 className="nhsuk-u-visually-hidden">
                {meta?.visuallyHiddenText ?? 'Support links'}
              </h2>
              <ul className="nhsuk-footer__list">
                {items.map((item) => (
                  <li className="nhsuk-footer__list-item" key={`${item.href}-${item.text}`}>
                    <a className="nhsuk-footer__list-item-link" href={item.href}>
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <p className="nhsuk-body-s">{copyrightText}</p>
        </div>
      </div>
    </footer>
  )
}
