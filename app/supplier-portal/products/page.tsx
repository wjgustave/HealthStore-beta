import { PortalBreadcrumb } from '@/components/supplier-portal/PortalBreadcrumb'
import { PortalCardGrid } from '@/components/supplier-portal/PortalCardGrid'
import { PORTAL_PATHS, PORTAL_SERVICE_NAME } from '@/lib/supplierPortal'
import { Page } from '@/components/app/Page'

export const metadata = { title: `Product management — ${PORTAL_SERVICE_NAME}` }

export default function ProductManagementPage() {
  return (
    <Page beforeContent={<PortalBreadcrumb items={[{ label: 'Product management' }]} />}>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">Product management</h1>
          <p className="nhsuk-body-l">
            Manage and onboard products on to the HealthStore.
          </p>
        </div>
      </div>
      <PortalCardGrid
        cards={[
          {
            href: PORTAL_PATHS.manage,
            title: 'Manage products',
            description: 'Update assurance documents and information for your existing HealthStore products',
          },
          {
            href: PORTAL_PATHS.onboard,
            title: 'Product onboarding',
            description: 'Provide assurance documents and information for new HealthStore products',
          },
        ]}
      />
    </Page>
  )
}
