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

/** Layout for every page in Guidance and resources. Omit `slug` on the first page. */
export function GuidancePage({ slug, children }: { slug?: GuidanceSlug; children: ReactNode }) {
  const title = slug ? guidanceTitle(slug) : GUIDANCE_LIBRARY.title
  const group = slug ? guidanceGroup(slug) : undefined
  const parents = [
    ...(group ? [{ label: GUIDANCE_LIBRARY.title, href: GUIDANCE_LIBRARY.href }] : []),
    ...(group && group.slug !== slug ? [{ label: group.title, href: guidanceHref(group.slug) }] : []),
  ]

  return (
    <div className="hs-page">
      <PageBreadcrumb items={[...parents, { label: title }]} />
      <div className="hs-pdp-with-sidebar">
        <GuidanceSideNav current={slug} />
        <div className="hs-pdp-with-sidebar__main">
          <article className="nhsuk-u-reading-width">
            <h1 className="nhsuk-heading-xl">{title}</h1>
            {children}
          </article>
        </div>
      </div>
    </div>
  )
}
