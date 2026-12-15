import type { App } from '@/lib/data'
import type { ProductNarrative } from '@/lib/content/productModel'
import { PdpSection } from '@/components/PdpSection'
import { pdpSectionTitle } from '@/lib/pdpSections'

/** "How to commission and procure" section — HealthStore role. Route, proposition and buyer pack stay off for now. */
export default function PdpHowToBuy({ app, narrative }: { app: App; narrative: ProductNarrative }) {
  const commercial = narrative.commercial_readiness
  if (!commercial?.healthstore_role) return null

  return (
    <PdpSection
      id="how-to-buy"
      shareKey="narrative-how-to-buy"
      title={pdpSectionTitle('how-to-buy', { appName: app.app_name })}
    >
      {/* [Provenance: NHS] Inset text for supporting context. */}
      <div className="nhsuk-inset-text nhsuk-u-margin-top-0">
        <span className="nhsuk-u-visually-hidden">Information: </span>
        <p className="nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-1">The NHS HealthStore&rsquo;s role in procurement</p>
        <p className="nhsuk-u-margin-bottom-0">{commercial.healthstore_role}</p>
      </div>
    </PdpSection>
  )
}
