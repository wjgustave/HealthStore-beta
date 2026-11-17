import type { ProductNarrative } from '@/lib/content/productModel'
import { getCommissionerFacingFunding } from '@/lib/data'
import { PdpSection } from '@/components/PdpSection'
import { FundingStatusBadge } from '@/components/Badges'
import { Tag } from '@/components/nhsuk/Tag'
import { pdpSectionTitle } from '@/lib/pdpSections'

/**
 * "Funding levers and tariff alignment" — ports the matt_demo commissioner_economics
 * levers grid (and tariff/QOF note) onto the hybrid PDP, and includes linked
 * commissioner-facing funding schemes (formerly the Funding opportunities section).
 *
 * Server component — no client boundary.
 */
function leverStatusColour(status: string): 'orange' | 'green' | 'blue' | 'grey' {
  const s = status.toLowerCase()
  if (s.includes('future') || s.includes('proposed') || s.includes('upcoming')) {
    return 'orange'
  }
  if (s.includes('live') || s.includes('applicable')) {
    return 'green'
  }
  if (s.includes('support') || s.includes('negotiate')) {
    return 'blue'
  }
  return 'grey'
}

export default function PdpFundingLevers({
  narrative,
  fundingIds = [],
}: {
  narrative: ProductNarrative
  fundingIds?: string[]
}) {
  const economics = narrative.commissioner_economics
  const levers = economics?.funding_levers ?? []
  const tariffNote = economics?.tariff_note?.trim()
  const schemes = getCommissionerFacingFunding(fundingIds)

  if (!tariffNote && levers.length === 0 && schemes.length === 0) return null

  return (
    <PdpSection
      id="funding-levers"
      shareKey="narrative-funding-levers"
      title={pdpSectionTitle('funding-levers')}
      description="Where cash, tariff and QOF incentives align with this pathway — plus linked commissioner funding schemes."
    >
      {tariffNote && (
        <div className="nhsuk-inset-text nhsuk-u-margin-top-0">
          <span className="nhsuk-u-visually-hidden">Information: </span>
          <p className="nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-1">Tariff and QOF implications</p>
          <p>{tariffNote}</p>
        </div>
      )}

      {levers.length > 0 && (
        <ul className="nhsuk-grid-row nhsuk-card-group">
          {levers.map((f) => (
            <li key={f.label} className="nhsuk-grid-column-one-half nhsuk-card-group__item">
              <div className="nhsuk-card">
                <div className="nhsuk-card__content">
                  <h3 className="nhsuk-card__heading nhsuk-heading-xs">{f.label}</h3>
                  <p className="nhsuk-u-margin-bottom-2">
                    <Tag text={f.status} colour={leverStatusColour(f.status)} />
                  </p>
                  <p>{f.note}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {schemes.length > 0 && (
        <div>
          <h3 className="nhsuk-heading-s">Linked funding schemes</h3>
          {schemes.map((f: any) => (
            <div key={f.id} className="nhsuk-card">
              <div className="nhsuk-card__content">
                <h4 className="nhsuk-card__heading nhsuk-heading-s">{f.title}</h4>
                <p className="nhsuk-u-margin-bottom-2">
                  <FundingStatusBadge status={f.status} />
                </p>
                <p>{f.description}</p>
                {f.total_value && (
                  <p className="nhsuk-body-s nhsuk-u-secondary-text-colour">Value: {f.total_value}</p>
                )}
                {f.external_url && (
                  <p>
                    <a href={f.external_url} target="_blank" rel="noopener noreferrer" className="nhsuk-link">
                      {f.external_url_label ?? `More information about ${f.title}`} (opens in a new tab)
                    </a>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </PdpSection>
  )
}
