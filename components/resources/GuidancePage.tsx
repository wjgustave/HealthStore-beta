import type { ReactNode } from 'react'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { GuidanceSideNav } from '@/components/resources/GuidanceSideNav'
import { GUIDANCE_LIBRARY, guidanceTitle, type GuidanceSlug } from '@/lib/guidanceLibrary'

/** Layout for every page in Guidance and resources. Omit `slug` on the first page. */
export function GuidancePage({ slug, children }: { slug?: GuidanceSlug; children: ReactNode }) {
  const title = slug ? guidanceTitle(slug) : GUIDANCE_LIBRARY.title
  const parents = slug ? [{ label: GUIDANCE_LIBRARY.title, href: GUIDANCE_LIBRARY.href }] : []

  return (
    <div className="hs-page">
      <PageBreadcrumb items={[...parents, { label: title }]} />
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-one-third">
          <GuidanceSideNav current={slug} />
        </div>
        <div className="nhsuk-grid-column-two-thirds">
          <article>
            <h1 className="nhsuk-heading-xl">{title}</h1>
            {children}
          </article>
        </div>
      </div>
    </div>
  )
}
