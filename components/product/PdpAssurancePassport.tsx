import type { App } from '@/lib/data'
import type { ProductNarrative } from '@/lib/content/productModel'
import { PdpSection } from '@/components/PdpSection'
import { pdpSectionTitle } from '@/lib/pdpSections'
import { deriveAssuranceDomains } from '@/lib/content/assuranceDomains'
import { isMarketPreview } from '@/lib/marketPreview'
import PdpRegulatoryPosition from '@/components/product/PdpRegulatoryPosition'

/**
 * Round 3 content migration — assurance passport for the hybrid PDP.
 *
 * Decisions (see archive/2026-11-ds-rebuild/public/DS/Audits/Luscii-Content-Mig-4):
 *  - R3-1 A: rendered as an "Assurance" section in the narrative spine, after How-to-buy.
 *  - R3-2 D: NHS task list for domain status with domain-by-domain detail in the list hints.
 *  - R3-3 C: domains default to deriveAssuranceDomains(app) from granular JSON. When a
 *            curated narrative.assurance_domains list is authored (matt_demo parity —
 *            e.g. myCOPD), that list is used instead so the passport matches the gold
 *            standard table.
 *  - Sep 2026 Assurance feedback: the HealthStore does not run national assurance or
 *            certify products. Domains follow the DTAC layout and list the supplier
 *            evidence held.
 *
 * This section is the page H1 on its own route, so its sub-headings are H2.
 *
 * Server component — no client boundary.
 */

export default function PdpAssurancePassport({
  app,
  narrative,
}: {
  app: App
  narrative: ProductNarrative
}) {
  // Prefer curated narrative domains (matt_demo parity) when authored; otherwise
  // derive from granular JSON so the passport cannot overstate the Safety tab.
  const domains =
    narrative.assurance_domains && narrative.assurance_domains.length > 0
      ? narrative.assurance_domains
      : deriveAssuranceDomains(app)

  if (domains.length === 0 && !narrative.regulatory_position) return null

  // Interoperability lives on the Implementation page. Commercial readiness is no longer
  // part of the assurance pack (pending commercial team review) — guard against legacy data.
  const packDomains = domains.filter((d) => d.domain !== 'Interoperability' && !/commercial/i.test(d.domain))

  const material = packDomains.filter((d) => d.status === 'incomplete' || d.status === 'expired')
  const speedNote = narrative.regulatory_position?.assurance_speed_note

  return (
    <PdpSection
      id="assurance"
      shareKey="narrative-assurance"
      title={pdpSectionTitle('assurance')}
      description={
        isMarketPreview(app)
          ? 'These are the assurance items a commissioner would expect to review. They are not held for this product.'
          : 'Your local team retains responsibility for due diligence — we make that faster by providing access to source documents in your workspace once verified.'
      }
    >
      {speedNote && (
        <>
          <p className="nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-1">How we support your local assurance</p>
          <p>{speedNote}</p>
        </>
      )}

      {material.length > 0 && (
        <div className="nhsuk-card nhsuk-card--warning">
          <div className="nhsuk-card__content">
            <h2 className="nhsuk-card__heading">
              <span className="nhsuk-u-visually-hidden">Important: </span>
              Material assurance gaps
            </h2>
            <ul className="nhsuk-list nhsuk-list--bullet">
              {material.map((d) => (
                <li key={d.domain}>
                  <strong>{d.domain}:</strong> {d.summary}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <PdpRegulatoryPosition narrative={narrative} app={app} />

      {packDomains.length > 0 && (
        <>
          <h2 className="nhsuk-heading-m nhsuk-u-margin-top-6">Assurance pack</h2>
          <ul className="nhsuk-task-list">
            {packDomains.map((d, index) => {
              const hintId = `assurance-${index + 1}-hint`
              const statusId = `assurance-${index + 1}-status`
              const hint = d.summary?.trim()
              const items = d.items ?? []
              return (
                <li key={d.domain} className="nhsuk-task-list__item">
                  <div className="nhsuk-task-list__name-and-hint">
                    <div className="nhsuk-u-font-weight-bold">{d.domain}</div>
                    {hint && (
                      <div className="nhsuk-task-list__hint" id={hintId}>
                        {hint}
                      </div>
                    )}
                    {items.length > 0 && (
                      <ul className="nhsuk-list nhsuk-u-margin-top-2 nhsuk-u-margin-bottom-0">
                        {items.map((item) => (
                          <li key={item.label} className="nhsuk-u-margin-bottom-1">
                            <strong>{item.label}:</strong> {item.value}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="nhsuk-task-list__status" id={statusId} />
                </li>
              )
            })}
          </ul>
        </>
      )}
    </PdpSection>
  )
}
