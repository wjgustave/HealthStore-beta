'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { PdpSectionLink } from '@/lib/pdpOnThisPage'

/**
 * Product section nav: the NHS service manual's side navigation (`app-side-nav`),
 * which no NHS or GOV.UK package publishes (exception E16). The product name is
 * the visible heading and labels the nav. Each item links to a section page; the
 * current page keeps its link, in bold with a blue bar, and has aria-current.
 * [Provenance: exception] service-manual.nhs.uk/design-system/components/contents-list (left-hand menu)
 */
export default function PdpSectionNav({
  sections,
  title,
  currentHref,
}: {
  sections: PdpSectionLink[]
  /** Product name: the nav's heading and accessible name. */
  title: string
  /** The current page's address; defaults to the browser's path. */
  currentHref?: string
}) {
  const pathname = usePathname()
  const current = currentHref ?? pathname
  if (sections.length === 0) return null

  return (
    <nav className="app-side-nav" aria-labelledby="pdp-side-nav-heading">
      <h2 className="app-side-nav__heading" id="pdp-side-nav-heading">
        {title}
      </h2>
      <ul className="nhsuk-list app-side-nav__list">
        {sections.map((item) => {
          const isActive = current === item.href
          return (
            <li
              key={item.id}
              className={isActive ? 'app-side-nav__item app-side-nav__item--current' : 'app-side-nav__item'}
            >
              <Link className="app-side-nav__link" href={item.href} aria-current={isActive ? 'page' : undefined}>
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
