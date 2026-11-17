import type { App } from '@/lib/data'
import type { ProductNarrative } from '@/lib/content/productModel'
import { PdpSection } from '@/components/PdpSection'
import { SummaryList } from '@/components/nhsuk/SummaryList'
import { pdpSectionTitle } from '@/lib/pdpSections'

/** "How to commission and procure" section — HealthStore role, commercial route and buyer pack. */
export default function PdpHowToBuy({ app, narrative }: { app: App; narrative: ProductNarrative }) {
  const commercial = narrative.commercial_readiness
  if (!commercial) return null

  return (
    <PdpSection
      id="how-to-buy"
      shareKey="narrative-how-to-buy"
      title={pdpSectionTitle('how-to-buy', { appName: app.app_name })}
    >
      {commercial.healthstore_role && (
        <div className="nhsuk-inset-text nhsuk-u-margin-top-0">
          <span className="nhsuk-u-visually-hidden">Information: </span>
          <p className="nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-1">The NHS HealthStore&rsquo;s role in procurement</p>
          <p className="nhsuk-u-margin-bottom-0">{commercial.healthstore_role}</p>
        </div>
      )}
      <SummaryList
        rows={[
          { label: 'Proposition type', val: commercial.proposition_type },
          { label: 'Recommended route', val: commercial.route_status },
          { label: 'Buyer pack', val: commercial.buyer_pack_status },
        ]
          .filter((f) => !!f.val)
          .map((f) => ({ key: { text: f.label }, value: { text: f.val } }))}
      />
    </PdpSection>
  )
}
