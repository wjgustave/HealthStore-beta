import type { ReactNode } from 'react'

// Markup from nhsuk-frontend 10.7.2 components/header/template.njk.
// The logo path is the one in that template. The template allows HTML in a
// navigation item; `html` is that slot. `text` stays the plain label.

const LOGO_PATH =
  'M200 0v80H0V0h200Zm-27.5 5.5c-14.5 0-29 5-29 22 0 10.2 7.7 13.5 14.7 16.3l.7.3c5.4 2 10.1 3.9 10.1 8.4 0 6.5-8.5 7.5-14 7.5s-12.5-1.5-16-3.5L135 70c5.5 2 13.5 3.5 20 3.5 15.5 0 32-4.5 32-22.5 0-19.5-25.5-16.5-25.5-25.5 0-5.5 5.5-6.5 12.5-6.5a35 35 0 0 1 14.5 3l4-13.5c-4.5-2-12-3-20-3Zm-131 2h-22l-14 65H22l9-45h.5l13.5 45h21.5l14-65H64l-9 45h-.5l-13-45Zm63 0h-18l-13 65h17l6-28H117l-5.5 28H129l13.5-65H125L119.5 32h-20l5-24.5Z'

export type HeaderNavigationItem = {
  href?: string
  text: string
  /** Replaces `text` inside the link. The template's navigation item `html`. */
  html?: ReactNode
  /** Accessible name when `html` hides part of the label, for example a count. */
  ariaLabel?: string
  active?: boolean
  current?: boolean
} | null

export type HeaderProps = {
  logo?: {
    href?: string
    alt?: string
    ariaLabel?: string
  }
  service?: {
    text?: string
    href?: string
  }
  navigation?: {
    ariaLabel?: string
    items?: HeaderNavigationItem[]
  }
}

function NhsLogo({ alt }: { alt: string }) {
  return (
    <svg
      className="nhsuk-header__logo"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 80"
      height={40}
      width={100}
      focusable="false"
      role="img"
      aria-label={alt}
    >
      <title>{alt}</title>
      <path fill="currentcolor" d={LOGO_PATH} />
    </svg>
  )
}

export function Header({ logo, service, navigation }: HeaderProps) {
  const alt = logo?.alt ?? 'NHS'
  const serviceText = service?.text?.trim()
  const serviceHref = service?.href
  const logoHref = logo?.href
  const combine = Boolean(
    serviceText && serviceHref && (!logoHref || logoHref === serviceHref),
  )
  const href = combine ? serviceHref : logoHref
  const ariaLabel =
    logo?.ariaLabel ??
    [alt, combine ? serviceText : undefined, 'homepage'].filter(Boolean).join(' ')
  const items = (navigation?.items ?? []).filter(
    (item): item is Exclude<HeaderNavigationItem, null> => Boolean(item),
  )

  const logoAndName = (
    <>
      <NhsLogo alt={alt} />
      {combine && serviceText ? (
        <span className="nhsuk-header__service-name">{serviceText}</span>
      ) : null}
    </>
  )

  return (
    <header className="nhsuk-header" data-module="nhsuk-header" role="banner">
      <div className="nhsuk-header__container nhsuk-width-container">
        <div className="nhsuk-header__service">
          {href ? (
            <a className="nhsuk-header__service-logo" href={href} aria-label={ariaLabel}>
              {logoAndName}
            </a>
          ) : (
            logoAndName
          )}
          {serviceText && !combine ? (
            serviceHref ? (
              <a className="nhsuk-header__service-name" href={serviceHref}>
                {serviceText}
              </a>
            ) : (
              <span className="nhsuk-header__service-name">{serviceText}</span>
            )
          ) : null}
        </div>
      </div>
      {items.length > 0 ? (
        <nav className="nhsuk-header__navigation" aria-label={navigation?.ariaLabel ?? 'Menu'}>
          <div className="nhsuk-header__navigation-container nhsuk-width-container">
            <ul className="nhsuk-header__navigation-list">
              {items.map((item) => {
                const marked = Boolean(item.active || item.current)
                const ariaCurrent = !marked ? undefined : item.current ? 'page' : 'true'
                const content = item.html ?? item.text
                const label = marked ? (
                  <strong className="nhsuk-header__navigation-item-current-fallback">
                    {content}
                  </strong>
                ) : (
                  content
                )
                return (
                  <li
                    className={
                      marked
                        ? 'nhsuk-header__navigation-item nhsuk-header__navigation-item--current'
                        : 'nhsuk-header__navigation-item'
                    }
                    key={`${item.href ?? ''}-${item.text}`}
                  >
                    {item.href ? (
                      <a
                        className="nhsuk-header__navigation-link"
                        href={item.href}
                        aria-current={ariaCurrent}
                        aria-label={item.ariaLabel}
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="nhsuk-header__navigation-text">{label}</span>
                    )}
                  </li>
                )
              })}
              <li className="nhsuk-header__menu" hidden>
                <button
                  className="nhsuk-header__menu-toggle nhsuk-header__navigation-link"
                  id="toggle-menu"
                  type="button"
                  aria-expanded="false"
                >
                  <span className="nhsuk-u-visually-hidden">Browse </span>More
                </button>
              </li>
            </ul>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
