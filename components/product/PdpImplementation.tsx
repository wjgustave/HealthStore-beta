import type { App } from '@/lib/data'
import type { ProductNarrative } from '@/lib/content/productModel'
import { PdpSection } from '@/components/PdpSection'
import { SummaryList } from '@/components/nhsuk/SummaryList'
import { pdpSectionTitle } from '@/lib/pdpSections'
import { isMarketPreview } from '@/lib/marketPreview'

/**
 * "Making it work at your site" — the curated implementation narrative.
 *
 * Ports the matt_demo implementation section (human wrapper, local workforce, timeline,
 * prerequisites) onto the hybrid PDP as a spine section after Assurance. This is the
 * curated summary; the reference "What it takes locally" tab keeps the JSON-level detail,
 * mirroring the assurance summary/detail split.
 *
 * Server component — no client boundary.
 */
export default function PdpImplementation({
  app,
  narrative,
}: {
  app: App
  narrative: ProductNarrative
}) {
  const impl = narrative.implementation
  if (!impl) return null
  const marketPreview = isMarketPreview(app)

  const cards = [
    { label: 'Clinical and human wrapper', value: impl.human_wrapper },
    { label: 'What you need locally', value: impl.workforce },
    { label: 'Timeline to go-live', value: impl.timescale },
  ].filter((c) => !!c.value)
  const onboardingSteps = impl.onboarding_steps ?? []

  return (
    <PdpSection
      id="implementation"
      shareKey="narrative-implementation"
      title={pdpSectionTitle('implementation')}
      description={
        marketPreview
          ? 'This is the service the supplier publishes. It is not an NHS deployment, and there is no commissioning route through the NHS HealthStore.'
          : 'Successful deployment depends on three things: clinical engagement, systematic patient invitation, and ongoing monitoring. Here is what the supplier provides and what your local team needs to organise.'
      }
    >
      {cards.length > 0 && (
        <SummaryList rows={cards.map((c) => ({ key: { text: c.label }, value: { text: c.value } }))} />
      )}

      {impl.prerequisites?.length > 0 && (
        <div>
          <h3 className="nhsuk-heading-s">Local prerequisites</h3>
          <ul className="nhsuk-list nhsuk-list--bullet">
            {impl.prerequisites.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}

      {!marketPreview && (
        <div className="nhsuk-card">
          <div className="nhsuk-card__content">
            <h3 className="nhsuk-card__heading nhsuk-heading-s">Supplier support included</h3>
            <p>
              The supplier provides onboarding, training materials, technical integration support and ongoing account management as
              part of the standard package. The NHS HealthStore brokers the introduction and tracks mobilisation milestones{impl.owner ? `, with the ${impl.owner} as the recommended local owner` : ''}.
            </p>

            {onboardingSteps.length > 0 && (
              <>
                <h4 className="nhsuk-heading-xs">Ongoing support</h4>
                <ol className="nhsuk-list nhsuk-list--number">
                  {onboardingSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                {impl.onboarding_ongoing_step && <p>{impl.onboarding_ongoing_step}</p>}
                {impl.onboarding_note && <p>{impl.onboarding_note}</p>}
              </>
            )}
          </div>
        </div>
      )}
    </PdpSection>
  )
}
