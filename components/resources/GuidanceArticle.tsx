import type { ReactNode } from 'react'
import { DoDontList as NhsDoDontList } from '@/components/nhsuk/DoDontList'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { Page } from '@/components/app/Page'

const TRAINING_AND_GUIDANCE = { label: 'Training and guidance', href: '/guidance-and-resources/guidance' }

export function GuidanceArticle({
  title,
  section = TRAINING_AND_GUIDANCE,
  children,
}: {
  title: string
  /** Parent section shown in the breadcrumb. Defaults to Training and guidance. */
  section?: { label: string; href: string }
  children: ReactNode
}) {
  return (
    <Page
      beforeContent={
        <PageBreadcrumb
          items={[
            { label: 'Guidance and resources', href: '/guidance-and-resources' },
            { label: section.label, href: section.href },
            { label: title },
          ]}
        />
      }
    >
      <div className="nhsuk-grid-row">
        <article className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">{title}</h1>
          {children}
        </article>
      </div>
    </Page>
  )
}

/** Product do / don't lists, rendered with the NHS card. */
export function DoDontList({
  title,
  type,
  items,
  headingLevel,
}: {
  title: string
  /** 2 when the list sits directly under the page heading. */
  headingLevel?: 2 | 3
  type: 'tick' | 'cross'
  items: string[]
}) {
  return (
    <NhsDoDontList
      heading={title}
      headingLevel={headingLevel}
      icon={type === 'tick' ? 'tick' : 'cross'}
      items={items.map((text) => ({ text }))}
    />
  )
}
