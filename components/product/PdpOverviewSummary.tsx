import type { ReactNode } from 'react'
import Link from 'next/link'
import type { App } from '@/lib/data'
import type { ProductNarrative } from '@/lib/content/productModel'
import { getDeploymentRegister, summarizeDeployments } from '@/lib/deploymentRegister'
import { pdpSectionPath } from '@/lib/pdpPageModel'
import type { PdpSectionLink } from '@/lib/pdpOnThisPage'
import type { PdpPageId } from '@/lib/pdpSections'
import { PdpShareRegion } from '@/components/PdpSharePrintContext'
import PdpRegulatoryPosition from '@/components/product/PdpRegulatoryPosition'
import { computeIllustrativeWorth, formatGbp } from '@/lib/pdpWorth'

/**
 * Summary-style product overview: one short block per section page, each
 * ending in an NHS action link to the full section. Used in place of the
 * commissioning snapshot for products flagged in lib/pdpSummary.ts.
 *
 * Server component — no client boundary.
 */

function Block({
  slug,
  sectionId,
  sectionLabel,
  title,
  children,
}: {
  slug: string
  sectionId: PdpPageId
  /** Side-nav label of the page the action link points at. */
  sectionLabel: string
  title: string
  children: ReactNode
}) {
  const headingId = `pdp-summary-${sectionId}`
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="nhsuk-heading-l">
        {title}
      </h2>
      <div className="nhsuk-u-margin-bottom-4">{children}</div>
      <Link className="nhsuk-action-link" href={pdpSectionPath(slug, sectionId)}>
        <svg
          className="nhsuk-icon nhsuk-icon--arrow-right-circle"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          focusable="false"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 0 0-10 9h11.7l-4-4a1 1 0 0 1 1.5-1.4l5.6 5.7a1 1 0 0 1 0 1.4l-5.6 5.7a1 1 0 0 1-1.5 0 1 1 0 0 1 0-1.4l4-4H2A10 10 0 1 0 12 2z" />
        </svg>
        <span className="nhsuk-action-link__text">{`Learn more about ${sectionLabel}`}</span>
      </Link>
    </section>
  )
}

/** Join a list in plain English: "a, b and c". */
function listInEnglish(items: string[]): string {
  if (items.length <= 1) return items[0] ?? ''
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

/** Distinct care settings, lower-cased, with parenthetical qualifiers removed. */
function careSettings(app: App): string[] {
  const seen = new Set<string>()
  for (const row of getDeploymentRegister(app)) {
    const raw = row.care_setting?.replace(/\s*\(.*?\)\s*/g, '').trim()
    if (!raw) continue
    for (const part of raw.split(/\s*(?:&|and)\s*/i)) {
      const setting = part.trim().toLowerCase().replace(/\s+care$/, '')
      if (setting) seen.add(setting)
    }
  }
  return [...seen].map((s) => `${s} care`)
}

export default function PdpOverviewSummary({
  app,
  narrative,
  sections,
}: {
  app: App
  narrative: ProductNarrative
  /** Section pages that exist for this product; blocks are only shown for these. */
  sections: PdpSectionLink[]
}) {
  const name: string = app.app_name
  const labels = new Map(sections.map((s) => [s.id, s.label]))
  const block = (sectionId: PdpPageId, title: string, children: ReactNode) => {
    const sectionLabel = labels.get(sectionId)
    if (!sectionLabel) return null
    return (
      <Block slug={app.slug} sectionId={sectionId} sectionLabel={sectionLabel} title={title}>
        {children}
      </Block>
    )
  }
  const bullets = narrative.what_it_does_bullets ?? []
  const tariffNote = narrative.commissioner_economics?.tariff_note
  const impl = narrative.implementation
  const commercial = narrative.commercial_readiness
  const deployments = getDeploymentRegister(app)
  const deploymentSummary = summarizeDeployments(deployments)
  const settings = careSettings(app)
  const hasRegulatory = !!narrative.regulatory_position
  const worth = computeIllustrativeWorth()

  return (
    <PdpShareRegion
      shareKey="overview"
      label={`Overview of ${name}`}
      description="Short summary of each section with links to the detail."
    >
      {bullets.length > 0 &&
        block(
          'how-it-helps',
          `How ${name} can change a treatment pathway`,
          <ul className="nhsuk-list nhsuk-list--bullet nhsuk-u-margin-bottom-0">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>,
        )}

      {block(
        'local-impact-and-value',
        `${name}'s local impact`,
        <>
          <div className="nhsuk-inset-text nhsuk-u-margin-top-0 nhsuk-u-margin-bottom-4">
            <span className="nhsuk-u-visually-hidden">Information: </span>
            <p>
              Illustrative economics for a 500-patient cohort. Cash and capacity are reported separately.
            </p>
          </div>
          <ul className="nhsuk-list nhsuk-list--bullet nhsuk-u-margin-bottom-0">
            <li>
              <strong>{formatGbp(worth.capacity)}</strong> capacity released per year — freed acute beds and clinician time
            </li>
            <li>
              <strong>{formatGbp(worth.cash)}</strong> cash-releasing per year — about 40% of capacity converted to elective
            </li>
            <li>
              <strong>
                {formatGbp(worth.netLow)} to {formatGbp(worth.netHigh)}
              </strong>{' '}
              net position per year, across the indicative price band
            </li>
          </ul>
        </>,
      )}

      {tariffNote &&
        block(
          'funding-levers',
          'Funding levers and tariffs',
          <p className="nhsuk-u-margin-bottom-0">
            {fundingTeaser(tariffNote)}
          </p>,
        )}

      {hasRegulatory &&
        block('assurance', 'Assurance', <PdpRegulatoryPosition narrative={narrative} heading={null} />)}

      {impl?.workforce &&
        block(
          'implementation',
          'Making it work at your site',
          <p className="nhsuk-u-margin-bottom-0">
            {impl.workforce}
          </p>,
        )}

      {deployments.length > 0 &&
        block(
          'peer-and-patient-experience',
          'NHS experience',
          <p className="nhsuk-u-margin-bottom-0">
            {name} has {deploymentSummary.total} recorded NHS deployment{deploymentSummary.total === 1 ? '' : 's'}
            {deploymentSummary.liveCount > 0 ? ` (${deploymentSummary.liveCount} live` : ''}
            {deploymentSummary.liveCount > 0 && deploymentSummary.pilotCount > 0
              ? `, ${deploymentSummary.pilotCount} pilot`
              : ''}
            {deploymentSummary.liveCount > 0 ? ')' : ''}
            {settings.length > 0 ? `, across ${listInEnglish(settings)}.` : '.'}
          </p>,
        )}

      {commercial &&
        block(
          'procurement',
          'How to commission and procure',
          <ul className="nhsuk-list nhsuk-list--bullet nhsuk-u-margin-bottom-0">
            {[
              { label: 'Recommended route', value: commercial.route_status },
              { label: 'Buyer pack', value: commercial.buyer_pack_status },
            ]
              .filter((f) => !!f.value)
              .map((f) => (
                <li key={f.label}>
                  <strong>{f.label}:</strong> {f.value}
                </li>
              ))}
          </ul>,
        )}
    </PdpShareRegion>
  )
}

/**
 * The overview quotes only the incentive part of the tariff note (QOF, BPT,
 * virtual ward tariff) — the emergency-tariff caveat stays on the section page.
 */
function fundingTeaser(tariffNote: string): string {
  const idx = tariffNote.indexOf('QOF indicator')
  return idx >= 0 ? tariffNote.slice(idx).trim() : tariffNote
}
