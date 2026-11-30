import type { ReactNode } from 'react'
import { dtacLabels, maturityLabels, effortLabels, evidenceLabels, supervisionLabels } from '@/lib/data'
import { isVisibleCondition } from '@/lib/visibleConditions'
import { Tag } from '@/components/nhsuk/Tag'

/**
 * Status/metadata tags rendered with the official NHS Tag. Each meaning keeps one
 * fixed tag colour so the same status looks the same everywhere.
 */
type TagColour = 'white' | 'grey' | 'green' | 'aqua-green' | 'blue' | 'purple' | 'pink' | 'red' | 'orange' | 'yellow'

export function DtacBadge({ status }: { status: string }) {
  const label = dtacLabels[status] ?? status
  const colour: TagColour = status === 'passed' ? 'green'
    : status === 'passed_refresh_required' ? 'orange'
    : status === 'required_not_confirmed' ? 'green'
    : 'grey'
  return <Tag colour={colour} text={label} />
}

const ESTABLISHED_MATURITY_LEVELS = new Set(['scaled', 'multi_site_live'])

export function MaturityBadge({
  level,
  hideEstablished = false,
}: {
  level: string
  /** Omit the badge when maturity maps to "Established" (hero / catalogue cards). */
  hideEstablished?: boolean
}) {
  if (hideEstablished && ESTABLISHED_MATURITY_LEVELS.has(level)) return null
  const label = maturityLabels[level] ?? level
  const colour: TagColour = level === 'scaled' ? 'green'
    : level === 'multi_site_live' ? 'blue'
    : level === 'limited_live' ? 'orange'
    : 'grey'
  return <Tag colour={colour} text={label} />
}

export function EvidenceBadge({ strength }: { strength: string }) {
  const label = evidenceLabels[strength] ?? strength
  const colour: TagColour = strength === 'strong' ? 'green'
    : strength === 'moderate' ? 'blue'
    : 'grey'
  return <Tag colour={colour} text={label} />
}

export function EffortBadge({ level }: { level: string }) {
  const label = effortLabels[level] ?? level
  const colour: TagColour = level === 'low' ? 'green' : level === 'medium' ? 'orange' : level === 'high' ? 'red' : 'grey'
  return <Tag colour={colour} text={label} />
}

/** A single condition or supervision label: small bold text in the main text colour. */
function MetaText({ text }: { text: string }) {
  return (
    <span className="nhsuk-body-s nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-0">
      {text}
    </span>
  )
}

export function SupervisionBadge({ model }: { model: string }) {
  return <MetaText text={supervisionLabels[model] ?? model} />
}

export function NiceTypeBadge({ type }: { type: string }) {
  if (type === 'HTG' || type === 'MTG') return type
  const colour: TagColour = type === 'EVA' ? 'blue' : 'grey'
  return <Tag colour={colour} text={type} />
}

export function TopicPill({ label }: { label: string }) {
  return <Tag colour="grey" text={label} />
}

const CONDITION_LABELS: Record<string, string> = {
  copd: 'COPD', insomnia: 'Insomnia', weight_management: 'Weight management',
  msk: 'MSK', eating_disorders: 'Eating disorders', cardiac_rehab: 'Cardiac rehab',
  pulmonary_rehab: 'Pulmonary rehab', anxiety: 'Anxiety',
}

export function conditionLabel(tag: string) {
  return CONDITION_LABELS[tag] ?? tag
}

export function ConditionTag({ tag }: { tag: string }) {
  return <MetaText text={conditionLabel(tag)} />
}

/** "A, B and C" */
function listWithAnd(items: string[]) {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

/** Mid-sentence form of a label: "Cardiac rehab" becomes "cardiac rehab"; acronyms such as COPD stay. */
function inSentence(label: string) {
  const first = label.split(' ')[0]
  return first === first.toUpperCase() ? label : label.charAt(0).toLowerCase() + label.slice(1)
}

/**
 * "{Supervision model} for {conditions}", for example "Self-management for COPD and pulmonary rehab".
 * Without a supervision model, the conditions are listed on their own, separated by commas.
 */
export function ConditionSupervisionLine({
  tags,
  model,
}: {
  tags?: string[] | null
  model?: string | null
}) {
  const conditions = (tags ?? []).map(conditionLabel)
  const supervision = model ? supervisionLabels[model] ?? model : ''
  const text = supervision
    ? conditions.length
      ? `${supervision} for ${listWithAnd(conditions.map(inSentence))}`
      : supervision
    : conditions.join(', ')
  if (!text) return null
  return <p className="nhsuk-body-s nhsuk-u-font-weight-bold">{text}</p>
}

/** Editorial tag rows (home news / campaigns / evidence). */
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
    <p className={className}>
      {topics.map((t) => (
        <span key={`topic-${t}`}>
          <TopicPill label={t} />{' '}
        </span>
      ))}
      {conditions.filter(isVisibleCondition).map((t) => (
        <span key={`condition-${t}`}>
          <ConditionTag tag={t} />{' '}
        </span>
      ))}
    </p>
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
    <p className={className || undefined}>
      <TopicPill label={evidenceType} />{' '}
      {conditions.filter(isVisibleCondition).map((t) => (
        <span key={t}>
          <ConditionTag tag={t} />{' '}
        </span>
      ))}
    </p>
  )
}

export function FundingStatusBadge({ status }: { status: string }) {
  const labels: Record<string, string> = {
    open: 'Live',
    closed: 'Closed',
    closed_confirm: 'Closed – confirm',
    upcoming: 'Future',
    periodic: 'Future',
  }
  const isUpcoming = status === 'upcoming' || status === 'periodic'
  const colour: TagColour = status === 'open' ? 'green' : isUpcoming ? 'orange' : 'grey'
  return <Tag colour={colour} text={labels[status] ?? status} />
}

/**
 * Inline alert. `info` renders NHS Inset text; `warning` and `danger` render the
 * NHS Warning callout (a warning card), labelled by severity.
 */
export function AlertBox({
  type,
  children,
  headingLevel = 3,
}: {
  type: 'warning' | 'info' | 'danger'
  children: ReactNode
  /** Warning callout heading level; pass 2 when the alert sits directly under the page H1. */
  headingLevel?: 2 | 3 | 4
}) {
  if (type === 'info') {
    return (
      <div className="nhsuk-inset-text">
        <span className="nhsuk-u-visually-hidden">Information: </span>
        <p>{children}</p>
      </div>
    )
  }
  const label = type === 'danger' ? 'Warning' : 'Important'
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4'
  return (
    <div className="nhsuk-card nhsuk-card--warning">
      <div className="nhsuk-card__content">
        <Heading className="nhsuk-card__heading">
          {label === 'Important' ? null : <span className="nhsuk-u-visually-hidden">Important: </span>}
          {label}
        </Heading>
        <p>{children}</p>
      </div>
    </div>
  )
}

export function SectionHeader({
  title,
  description,
  id,
}: {
  title: string
  description?: string
  id?: string
}) {
  return (
    <>
      <h2 id={id} className="nhsuk-heading-l">
        {title}
      </h2>
      {description && <p className="nhsuk-u-secondary-text-colour">{description}</p>}
    </>
  )
}
