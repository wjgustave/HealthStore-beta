import Link from 'next/link'
import { GUIDANCE_GROUPS, GUIDANCE_LIBRARY, guidanceHref, type GuidanceSlug } from '@/lib/guidanceLibrary'

function SideNavGroups({ current }: { current?: GuidanceSlug }) {
  return (
    <>
      {GUIDANCE_GROUPS.map(group => (
        <div key={group.title} className="hs-guidance-nav__group">
          <h2 className="hs-on-this-page__title">{group.title}</h2>
          <ul className="hs-on-this-page__list">
            {group.pages.map(page => {
              const isCurrent = page.slug === current
              return (
                <li key={page.slug}>
                  <Link
                    className={`hs-on-this-page__link${isCurrent ? ' hs-on-this-page__link--active' : ''}`}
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
 * Uses the product pages' side navigation styles (`hs-on-this-page`, see
 * `PdpOnThisPage`), with a sub-heading for each group. Until the layout has two
 * columns it sits inside an NHS Details component, so the page heading is not
 * pushed below 14 links. Only one of the two copies is displayed at a time, so
 * only one is in the accessibility tree.
 */
export function GuidanceSideNav({ current }: { current?: GuidanceSlug }) {
  return (
    <div>
      <nav className="hs-on-this-page hs-guidance-nav__full" aria-label={GUIDANCE_LIBRARY.title}>
        <SideNavGroups current={current} />
      </nav>
      <nav className="hs-guidance-nav__compact" aria-label={GUIDANCE_LIBRARY.title}>
        <details className="nhsuk-details">
          <summary className="nhsuk-details__summary">
            <span className="nhsuk-details__summary-text">All guidance and resources</span>
          </summary>
          <div className="nhsuk-details__text">
            <SideNavGroups current={current} />
          </div>
        </details>
      </nav>
    </div>
  )
}
