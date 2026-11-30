import ManagedProductsTable from '@/components/supplier-portal/ManagedProductsTable'
import { PortalBreadcrumb } from '@/components/supplier-portal/PortalBreadcrumb'
import { PORTAL_PATHS, PORTAL_SERVICE_NAME } from '@/lib/supplierPortal'
import { Page } from '@/components/app/Page'

export const metadata = { title: `Manage products — ${PORTAL_SERVICE_NAME}` }

export default function ManageProductsPage() {
  return (
    <Page beforeContent={<PortalBreadcrumb items={[{ label: 'Product management', href: PORTAL_PATHS.products }, { label: 'Manage products' }]} />}>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">Manage products</h1>
          <p className="nhsuk-body-l">
            Manage and update assurance documents and information for your existing HealthStore products.
          </p>
          <ManagedProductsTable />
        </div>
      </div>
    </Page>
  )
}
