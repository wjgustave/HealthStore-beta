import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { Card } from '@/components/nhsuk/Card'
import { pathwayHref } from '@/lib/cataloguePathways'
import { Page } from '@/components/app/Page'

type PathwaySummary = {
  slug: string
  label: string
  /** Products on the pathway that are available to commission. */
  count: number
}

export default function AppsDiscoveryClient({ pathways }: { pathways: PathwaySummary[] }) {
  const availablePathways = pathways.filter((p) => p.count > 0)
  const roadmapPathways = pathways.filter((p) => p.count === 0)

  return (
    <Page beforeContent={<PageBreadcrumb items={[{ label: 'Product catalogue' }]} />}>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">Product catalogue</h1>
        </div>
      </div>

      <section aria-labelledby="digital-therapeutics-heading" className="nhsuk-u-margin-bottom-7">
        <div className="nhsuk-grid-row">
          <div className="nhsuk-grid-column-two-thirds">
            <h2 id="digital-therapeutics-heading" className="nhsuk-heading-l">
              Digital therapeutics
            </h2>
            <p>Find digital therapeutics by condition and pathway.</p>
          </div>
        </div>
        {/* [Provenance: NHS] Card group of clickable chevron cards, one-third columns. */}
        <ul className="nhsuk-grid-row nhsuk-card-group">
          {availablePathways.map(p => (
            <li key={p.slug} className="nhsuk-grid-column-one-third nhsuk-card-group__item">
              <Card
                clickable
                headingLevel={3}
                href={pathwayHref(p.slug)}
                heading={{ text: p.label, size: 'm' }}
              />
            </li>
          ))}
        </ul>
      </section>

      {roadmapPathways.length > 0 ? (
        <section aria-labelledby="coming-soon-heading">
          <div className="nhsuk-grid-row">
            <div className="nhsuk-grid-column-two-thirds">
              <h2 id="coming-soon-heading" className="nhsuk-heading-m">
                Pathways and conditions coming to the NHS HealthStore soon
              </h2>
              <p className="nhsuk-body-m">
                The NHS HealthStore is growing. Additional pathways are on our roadmap and will be available as evidence and supplier readiness are confirmed.
              </p>
              <h3 className="nhsuk-heading-s">Coming soon</h3>
              <ul className="nhsuk-list nhsuk-list--bullet">
                {roadmapPathways.map(p => (
                  <li key={p.slug}>{p.label}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}
    </Page>
  )
}
