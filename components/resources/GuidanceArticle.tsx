import type { ReactNode } from 'react'
import { DoDontList as NhsDoDontList } from '@/components/nhsuk/DoDontList'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'

const TRAINING_AND_GUIDANCE = { label: 'Training and guidance', href: '/resources/guidance' }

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
    <div className="nhsuk-grid-row">
      <article className="nhsuk-grid-column-two-thirds">
        <PageBreadcrumb
          items={[
            { label: 'Resource library', href: '/resources' },
            { label: section.label, href: section.href },
            { label: title },
          ]}
        />
        <h1 className="nhsuk-heading-xl">{title}</h1>
        {children}
      </article>
    </div>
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
