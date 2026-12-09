import { notFound } from 'next/navigation'
import { Page } from '@/components/app/Page'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { ProductCard } from '@/components/catalogue/ProductCard'
import { SummaryList } from '@/components/nhsuk/SummaryList'
import { getSupplier, getSuppliers } from '@/lib/suppliers'

type Params = { supplier: string }

export async function generateStaticParams() {
  return getSuppliers().map((s) => ({ supplier: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const supplier = getSupplier((await params).supplier)
  return { title: supplier ? `${supplier.name} — NHS HealthStore` : 'Not found' }
}

/**
 * A supplier: contact details and the products it has in the catalogue.
 * Reached from the "Supplied by" link on a product's first page.
 * [Provenance: NHS] service-manual.nhs.uk/design-system/components/summary-list
 */
export default async function SupplierPage({ params }: { params: Promise<Params> }) {
  const supplier = getSupplier((await params).supplier)
  if (!supplier) notFound()

  const { name, contactName, contactEmail, website, products } = supplier
  const rows = [
    ...(contactName ? [{ key: { text: 'Contact' }, value: { text: contactName } }] : []),
    ...(contactEmail
      ? [{ key: { text: 'Email' }, value: { html: `<a class="nhsuk-link" href="mailto:${contactEmail}">${contactEmail}</a>` } }]
      : []),
    ...(website
      ? [{ key: { text: 'Website' }, value: { html: `<a class="nhsuk-link" href="${website.url}">${website.label}</a>` } }]
      : []),
  ]

  return (
    <Page
      beforeContent={
        <PageBreadcrumb items={[{ label: 'Product catalogue', href: '/catalogue' }, { label: name }]} />
      }
    >
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">{name}</h1>
          <span className="nhsuk-caption-xl nhsuk-caption--bottom">Supplier</span>

          {rows.length > 0 ? (
            <>
              <h2 className="nhsuk-heading-m">Supplier details</h2>
              <SummaryList rows={rows} />
            </>
          ) : null}

          <h2 className="nhsuk-heading-m">
            {products.length === 1 ? 'Product on the NHS HealthStore' : `Products on the NHS HealthStore (${products.length})`}
          </h2>
          <ul className="nhsuk-list">
            {products.map((app) => (
              <ProductCard key={app.id} app={app} headingLevel={3} />
            ))}
          </ul>
        </div>
      </div>
    </Page>
  )
}
