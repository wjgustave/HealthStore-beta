import { Fragment, type ReactNode } from 'react'
import { Tag } from '@/components/nhsuk/Tag'
import { isVisibleCondition } from '@/lib/visibleConditions'

const CONDITION_LABELS: Record<string, string> = {
  copd: 'COPD',
  insomnia: 'Insomnia',
  weight_management: 'Weight management',
  msk: 'MSK',
  eating_disorders: 'Eating disorders',
  cardiac_rehab: 'Cardiac rehab',
}

export function EditorialTopicPill({ label }: { label: string }) {
  return <Tag text={label} colour="grey" />
}

/** Evidence type / category — same visual language as topic pills on home editorial only */
export function EditorialCategoryPill({ label }: { label: string }) {
  return <Tag text={label} colour="grey" />
}

export function EditorialConditionPill({ tag }: { tag: string }) {
  const label = CONDITION_LABELS[tag] ?? tag
  return <Tag text={label} colour="blue" />
}

/** Tags separated by spaces so they wrap on narrow screens. */
function TagRow({ className, children }: { className: string; children: ReactNode[] }) {
  return (
    <p className={className || undefined}>
      {children.map((child, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          {child}
        </Fragment>
      ))}
    </p>
  )
}

export function EditorialPillRow({
  topics,
  conditions,
  className = 'nhsuk-u-margin-bottom-2',
}: {
  topics: string[]
  conditions: string[]
  className?: string
}) {
  return (
    <TagRow className={className}>
      {[
        ...topics.map((t) => <EditorialTopicPill key={t} label={t} />),
        ...conditions.filter(isVisibleCondition).map((t) => <EditorialConditionPill key={t} tag={t} />),
      ]}
    </TagRow>
  )
}

export function EditorialEvidenceMetaRow({
  evidenceType,
  conditions,
  className = '',
}: {
  evidenceType: string
  conditions: string[]
  className?: string
}) {
  return (
    <TagRow className={className}>
      {[
        <EditorialCategoryPill key="category" label={evidenceType} />,
        ...conditions.filter(isVisibleCondition).map((t) => <EditorialConditionPill key={t} tag={t} />),
      ]}
    </TagRow>
  )
}
