import Link from 'next/link'
import { GUIDANCE_GROUPS, GUIDANCE_LIBRARY, guidanceHref, type GuidanceSlug } from '@/lib/guidanceLibrary'

function SideNavLists({ current }: { current?: GuidanceSlug }) {
  return (
    <>
      {GUIDANCE_GROUPS.map(group => (
        <div key={group.title}>
          <h2 className="app-side-nav__heading">{group.title}</h2>
          <ul className="nhsuk-list app-side-nav__list">
            {group.pages.map(page => {
              const isCurrent = page.slug === current
              return (
                <li
                  key={page.slug}
                  className={`app-side-nav__item${isCurrent ? ' app-side-nav__item--current' : ''}`}
                >
                  <Link
                    className="app-side-nav__link"
                    href={guidanceHref(page.slug)}
                    aria-current={isCurrent ? 'page' : undefined}
                  >
                    {page.title}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </>
  )
}

/**
 * Side navigation for the Guidance and resources library. [Provenance: Bespoke]
 *
 * Markup and styles follow the NHS service manual's own `app-side-nav`; neither
 * nhsuk-frontend nor govuk-frontend publishes one. Below desktop it sits inside an
 * NHS Details component, so the page heading is not pushed below 14 links. Only
 * one of the two copies is displayed at a time, so only one is in the
 * accessibility tree.
 */
export function GuidanceSideNav({ current }: { current?: GuidanceSlug }) {
  return (
    <>
      <nav className="app-side-nav app-side-nav--from-desktop" aria-label={GUIDANCE_LIBRARY.title}>
        <SideNavLists current={current} />
      </nav>
      <nav className="app-side-nav app-side-nav--until-desktop" aria-label={GUIDANCE_LIBRARY.title}>
        <details className="nhsuk-details">
          <summary className="nhsuk-details__summary">
            <span className="nhsuk-details__summary-text">All guidance and resources</span>
          </summary>
          <div className="nhsuk-details__text">
            <SideNavLists current={current} />
          </div>
        </details>
      </nav>
    </>
  )
}
