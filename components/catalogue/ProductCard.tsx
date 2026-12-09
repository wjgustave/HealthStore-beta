import Link from 'next/link'
import Image from 'next/image'
import type { App } from '@/lib/data'
import { ConditionSupervisionLine, MaturityBadge } from '@/components/Badges'
import { CompareCheckbox } from '@/components/CompareCheckbox'
import { Tag } from '@/components/nhsuk/Tag'
import { getProductNarrative } from '@/lib/content/productNarratives'
import { catalogueSummary } from '@/lib/pdpSummary'
import { isMarketPreview } from '@/lib/marketPreview'

/**
 * A product in a catalogue list. Render inside a `ul`.
 * The product name heading stays plain text: "View product details" is the card's only link to the product page.
 */
export function ProductCard({ app, headingLevel = 2 }: { app: App; headingLevel?: 2 | 3 }) {
  const narrative = getProductNarrative(app.slug)
  const cardDescription = catalogueSummary(app, narrative)
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  return (
    <li>
      <div className="nhsuk-card">
        <div className="nhsuk-card__content">
          {app.logo_path ? <Image src={app.logo_path} alt="" width={40} height={40} /> : null}
          <Heading className="nhsuk-card__heading nhsuk-heading-m nhsuk-u-margin-bottom-1">{app.app_name}</Heading>
          <p className="nhsuk-body-s nhsuk-u-secondary-text-colour">{app.supplier_name}</p>
          {app.nhse_125k_eligible && app.slug !== 'clinitouch' ? <Tag text="NHSE £125k" colour="green" /> : null}

          <ConditionSupervisionLine tags={app.condition_tags} model={app.supervision_model} />
          <p className="nhsuk-card__description">{cardDescription}</p>

          <div className="nhsuk-u-margin-bottom-4">
            {app.maturity_level && !app.hide_maturity_tag ? <MaturityBadge level={app.maturity_level} hideEstablished /> : null}
            {isMarketPreview(app) && <Tag text="Not available to commission" colour="grey" />}
          </div>

          <Link
            href={`/apps/${app.slug}`}
            className="nhsuk-button nhsuk-button--brand nhsuk-u-margin-bottom-4"
            aria-label={`View product details for ${app.app_name}`}
          >
            View product details
          </Link>
          <CompareCheckbox appId={app.id} appName={app.app_name} />
        </div>
      </div>
    </li>
  )
}
