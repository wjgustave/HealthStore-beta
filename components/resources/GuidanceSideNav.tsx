import Link from 'next/link'
import {
  GUIDANCE_GROUPS,
  GUIDANCE_LIBRARY,
  guidanceGroup,
  guidanceHref,
  type GuidanceSlug,
} from '@/lib/guidanceLibrary'

type SideNavLink = { slug: GuidanceSlug; title: string }

/**
 * Side navigation for the Guidance and resources library: the official NHS
 * Contents list, as on the product pages (`PdpSectionNav`).
 *
 * Two levels: the first page (no `current`) lists the groups; a group's landing
 * page and its pages list the pages in that group.
 * [Provenance: NHS] service-manual.nhs.uk/design-system/components/contents-list
 */
export function GuidanceSideNav({ current }: { current?: GuidanceSlug }) {
  const group = current ? guidanceGroup(current) : undefined
  const links: readonly SideNavLink[] = group ? group.pages : GUIDANCE_GROUPS

  return (
    <nav className="nhsuk-contents-list" role="navigation" aria-label={group ? group.title : GUIDANCE_LIBRARY.title}>
      <h2 className="nhsuk-u-visually-hidden">Contents</h2>
      <ol className="nhsuk-contents-list__list">
        {links.map(link =>
          link.slug === current ? (
            <li
              key={link.slug}
              className="nhsuk-contents-list__item nhsuk-contents-list__item--current"
              aria-current="page"
            >
              <span className="nhsuk-contents-list__current">{link.title}</span>
            </li>
          ) : (
            <li key={link.slug} className="nhsuk-contents-list__item">
              <Link className="nhsuk-contents-list__link" href={guidanceHref(link.slug)}>
                {link.title}
              </Link>
            </li>
          ),
        )}
      </ol>
    </nav>
  )
}
