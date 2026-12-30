import Link from 'next/link'
import {
  GUIDANCE_GROUPS,
  GUIDANCE_LIBRARY,
  guidanceGroup,
  guidanceHref,
  type GuidanceSlug,
} from '@/lib/guidanceLibrary'

type SideNavLink = { slug: GuidanceSlug; title: string }

function SideNavList({ links, current }: { links: readonly SideNavLink[]; current?: GuidanceSlug }) {
  return (
    <ul className="hs-on-this-page__list">
      {links.map(link => {
        const isCurrent = link.slug === current
        return (
          <li key={link.slug}>
            <Link
              className={`hs-on-this-page__link${isCurrent ? ' hs-on-this-page__link--active' : ''}`}
              href={guidanceHref(link.slug)}
              aria-current={isCurrent ? 'page' : undefined}
            >
              {link.title}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

/**
 * Side navigation for the Guidance and resources library. [Provenance: Bespoke]
 *
 * Two levels: the first page (no `current`) lists the groups; a group's landing
 * page and its pages list the pages in that group, under the group name.
 *
 * Uses the product pages' side navigation styles (`hs-on-this-page`, see
 * `PdpOnThisPage`). Until the layout has two columns it sits inside an NHS
 * Details component. Only one of the two copies is displayed at a time, so only
 * one is in the accessibility tree.
 */
export function GuidanceSideNav({ current }: { current?: GuidanceSlug }) {
  const group = current ? guidanceGroup(current) : undefined
  const label = group ? group.title : GUIDANCE_LIBRARY.title
  const links = group ? group.pages : GUIDANCE_GROUPS

  return (
    <div>
      <nav className="hs-on-this-page hs-guidance-nav__full" aria-label={label}>
        {group ? <h2 className="hs-on-this-page__title">{label}</h2> : null}
        <SideNavList links={links} current={current} />
      </nav>
      <nav className="hs-guidance-nav__compact" aria-label={label}>
        <details className="nhsuk-details">
          <summary className="nhsuk-details__summary">
            <span className="nhsuk-details__summary-text">{label}</span>
          </summary>
          <div className="nhsuk-details__text">
            <SideNavList links={links} current={current} />
          </div>
        </details>
      </nav>
    </div>
  )
}
