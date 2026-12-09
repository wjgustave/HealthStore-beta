import { notFound } from 'next/navigation'
import { getAllApps } from '@/lib/data'
import { CATALOGUE_PATHWAYS, appsForPathway, getPathway, hasPathwayPage } from '@/lib/cataloguePathways'
import { isMarketPreview } from '@/lib/marketPreview'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { ProductCard } from '@/components/catalogue/ProductCard'
import { Page } from '@/components/app/Page'

/** Products that are not available to commission are not listed on the catalogue. */
const SHOW_NOT_ON_STORE = false

export const dynamicParams = false

export function generateStaticParams() {
  const apps = getAllApps()
  return CATALOGUE_PATHWAYS.filter((p) => hasPathwayPage(p, apps)).map((p) => ({ pathway: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ pathway: string }> }) {
  const pathway = getPathway((await params).pathway)
  return pathway ? { title: `${pathway.label} — NHS HealthStore`, description: pathway.intro } : {}
}

export default async function CataloguePathwayPage({ params }: { params: Promise<{ pathway: string }> }) {
  const apps = getAllApps()
  const pathway = getPathway((await params).pathway)
  if (!pathway || !hasPathwayPage(pathway, apps)) notFound()

  const products = appsForPathway(pathway, apps)
  const onStore = products.filter((app) => !isMarketPreview(app))
  const notOnStore = products.filter((app) => isMarketPreview(app))

  return (
    <Page
      beforeContent={
        <PageBreadcrumb
          items={[
            { label: 'Product catalogue', href: '/catalogue' },
            { label: pathway.label },
          ]}
        />
      }
    >
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">{pathway.label}</h1>
          <p className="nhsuk-lede-text">{pathway.intro}</p>

          <ul className="nhsuk-list">
            {onStore.map((app) => (
              <ProductCard key={app.id} app={app} />
            ))}
          </ul>

          {SHOW_NOT_ON_STORE && notOnStore.length > 0 && (
            <section aria-labelledby="not-on-store-heading" className="nhsuk-u-margin-top-7">
              <h2 id="not-on-store-heading" className="nhsuk-heading-l">
                Not on the Commissioning Store
              </h2>
              <ul className="nhsuk-list">
                {notOnStore.map((app) => (
                  <ProductCard key={app.id} app={app} headingLevel={3} />
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </Page>
  )
}
