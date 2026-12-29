import type { ReactNode } from 'react'
import type { App } from '@/lib/data'
import type { ProductNarrative } from '@/lib/content/productModel'
import { niceTechGuidanceRefs } from '@/lib/pdpEvidence'
import { Tag } from '@/components/nhsuk/Tag'

type RegFact = { label: string; value: ReactNode }

/**
 * Builds the regulatory-position facts (NICE recommendation, HTG / MTG guidance,
 * device class, DTAC status) from a narrative. Shared by the assurance section and
 * the product overview teaser; HTG / MTG rows are only added when `app` is passed.
 */
export function buildRegulatoryFacts(narrative: ProductNarrative, app?: App): RegFact[] {
  const reg = narrative.regulatory_position
  const facts: RegFact[] = []
  if (reg?.nice) {
    const noRecommendation = /no recommendation/i.test(reg.nice.status)
    facts.push({
      label: noRecommendation ? 'NICE guidance' : 'NICE recommendation',
      value: (
        <>
          <a href={reg.nice.url} target="_blank" rel="noopener noreferrer" className="nhsuk-link">
            {reg.nice.ref}
          </a>
          {noRecommendation ? <span className="nhsuk-u-display-block">{reg.nice.status}</span> : null}
          <span className="nhsuk-u-display-block">Last updated {reg.nice.last_updated}</span>
        </>
      ),
    })
  }
  const techGuidance = app ? niceTechGuidanceRefs(app, reg?.nice?.ref) : []
  if (techGuidance.length > 0) {
    facts.push({
      label: 'NICE HealthTech guidance',
      value: (
        <ul className="nhsuk-list nhsuk-u-margin-bottom-0">
          {techGuidance.map((g) => (
            <li key={g.ref}>
              {g.url ? (
                <a href={g.url} target="_blank" rel="noopener noreferrer" className="nhsuk-link">
                  {g.ref}
                </a>
              ) : (
                g.ref
              )}
              {g.date ? <span className="nhsuk-u-display-block">{g.date}</span> : null}
              {g.note ? <span className="nhsuk-u-display-block">{g.note}</span> : null}
            </li>
          ))}
        </ul>
      ),
    })
  }
  if (reg?.device_class) {
    facts.push({
      label: 'Medical device classification',
      value: (
        <>
          <span className="nhsuk-u-display-block">{reg.device_class}</span>
          {reg.device_class_pending_note ? (
            <span className="nhsuk-u-display-block nhsuk-u-margin-top-1 nhsuk-u-margin-bottom-1">
              <Tag text={reg.device_class_pending_note} colour="yellow" />
            </span>
          ) : null}
          {reg.mhra_pard && (
            <a href={reg.mhra_pard.url} target="_blank" rel="noopener noreferrer" className="nhsuk-link">
              MHRA PARD record
            </a>
          )}
        </>
      ),
    })
  }
  if (reg && reg.dtac_complete !== undefined) {
    facts.push({
      label: 'DTAC status',
      value: reg.dtac_complete ? (
        <>
          <Tag text="Complete" colour="green" />
          <span className="nhsuk-u-display-block nhsuk-u-margin-top-1">Evidence provided</span>
        </>
      ) : (
        <>
          <Tag text="Not complete" colour="grey" />
          <span className="nhsuk-u-display-block nhsuk-u-margin-top-1">Evidence not provided</span>
        </>
      ),
    })
  }
  return facts
}

/**
 * Summary list of regulatory facts. Renders nothing when there are none.
 * The heading is an H2 because the assurance section it sits in is the page H1.
 */
export default function PdpRegulatoryPosition({
  narrative,
  app,
  heading = 'Regulatory position',
}: {
  narrative: ProductNarrative
  /** Product record — when passed, HTG / MTG guidance held is listed too. */
  app?: App
  /** Optional heading above the list; pass null to omit. */
  heading?: string | null
}) {
  const facts = buildRegulatoryFacts(narrative, app)
  if (facts.length === 0) return null
  return (
    <div>
      {heading ? <h2 className="nhsuk-heading-m">{heading}</h2> : null}
      <dl className="nhsuk-summary-list nhsuk-u-margin-bottom-0">
        {facts.map((f) => (
          <div key={f.label} className="nhsuk-summary-list__row">
            <dt className="nhsuk-summary-list__key">{f.label}</dt>
            <dd className="nhsuk-summary-list__value">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
