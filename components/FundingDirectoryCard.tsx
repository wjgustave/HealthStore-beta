import { Tag } from '@/components/nhsuk/Tag'
import type { App } from '@/lib/data'
import { isFundingCondition } from '@/lib/visibleConditions'

const CONDITION_LABELS: Record<string, string> = {
  copd: 'COPD',
  insomnia: 'Insomnia',
  weight_management: 'Weight management',
  msk: 'MSK',
  eating_disorders: 'Eating disorders',
  cardiac_rehab: 'Cardiac rehab',
  pulmonary_rehab: 'Pulmonary rehab',
  anxiety: 'Anxiety',
}

/** Shape of rows in `content/funding/funding.json` used by the funding directory. */
export type FundingDirectoryRecord = {
  id: string
  title: string
  sponsoring_body: string
  description: string
  total_value: string | null
  closing_date: string | null
  closing_date_note: string | null
  status: string
  condition_tags: string[]
  app_tags: string[]
  notes?: string | null
  external_url?: string | null
  external_url_label?: string | null
}

function formatClosingSummary(f: FundingDirectoryRecord): string {
  const note = f.closing_date_note?.trim()
  if (f.closing_date) {
    const d = new Date(f.closing_date)
    if (!Number.isNaN(d.getTime())) {
      const formatted = d.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
      return note ? `${formatted} — ${note}` : formatted
    }
  }
  if (note) return note
  return 'Ongoing — confirm with sponsor'
}

export function FundingDirectoryCard({
  f,
  headingLevel = 2,
}: {
  f: FundingDirectoryRecord
  apps?: App[]
  headingLevel?: 2 | 3
}) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  const titleId = `funding-title-${f.id}`
  const metaLine = `${f.sponsoring_body || 'Sponsor not stated'} · ${formatClosingSummary(f)}`
  const conditions = f.condition_tags.filter(isFundingCondition)

  return (
    <article aria-labelledby={titleId} className="nhsuk-card nhsuk-u-margin-bottom-4">
      <div className="nhsuk-card__content">
        <Heading id={titleId} className="nhsuk-card__heading nhsuk-heading-m">
          {f.title}
        </Heading>
        <p className="nhsuk-u-font-weight-bold">{f.total_value || 'Amount not stated'}</p>
        <p className="nhsuk-card__description">{f.description}</p>
        <p>{metaLine}</p>
        {conditions.length > 0 ? (
          <div>
            {conditions.map((tag) => (
              <span key={tag} className="nhsuk-u-margin-right-2">
                <Tag text={CONDITION_LABELS[tag] ?? tag} colour="blue" />
              </span>
            ))}
          </div>
        ) : null}
        {f.notes ? <p>{f.notes}</p> : null}
        {f.external_url ? (
          <p className="nhsuk-u-margin-bottom-0">
            <a className="nhsuk-link" href={f.external_url}>
              {f.external_url_label ?? `More information about ${f.title}`}
            </a>
          </p>
        ) : null}
      </div>
    </article>
  )
}
