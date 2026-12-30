import type { ReactNode } from 'react'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { GuidanceSideNav } from '@/components/resources/GuidanceSideNav'
import {
  GUIDANCE_LIBRARY,
  guidanceGroup,
  guidanceHref,
  guidanceTitle,
  type GuidanceSlug,
} from '@/lib/guidanceLibrary'

/** Layout for every page in Guidance and resources, matching the product pages (`PdpFrame`). Omit `slug` on the first page. */
export function GuidancePage({ slug, children }: { slug?: GuidanceSlug; children: ReactNode }) {
  const title = slug ? guidanceTitle(slug) : GUIDANCE_LIBRARY.title
  const group = slug ? guidanceGroup(slug) : undefined
  const parents = [
    ...(group ? [{ label: GUIDANCE_LIBRARY.title, href: GUIDANCE_LIBRARY.href }] : []),
    ...(group && group.slug !== slug ? [{ label: group.title, href: guidanceHref(group.slug) }] : []),
  ]

  return (
    <div className="nhsuk-width-container">
      <PageBreadcrumb items={[...parents, { label: title }]} />
      <div className="nhsuk-main-wrapper nhsuk-main-wrapper--s">
        <div className="nhsuk-grid-row">
          <aside className="nhsuk-grid-column-one-third hs-pdp-aside">
            <GuidanceSideNav current={slug} />
          </aside>
          <article className="nhsuk-grid-column-two-thirds hs-pdp-main">
            <h1 className="nhsuk-heading-xl">{title}</h1>
            {children}
          </article>
        </div>
      </div>
    </div>
  )
}
