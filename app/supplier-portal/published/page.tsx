import { PortalBreadcrumb } from '@/components/supplier-portal/PortalBreadcrumb'
import PublishedPagesTable from '@/components/supplier-portal/PublishedPagesTable'
import { PORTAL_SERVICE_NAME } from '@/lib/supplierPortal'
import { Page } from '@/components/app/Page'

export const metadata = { title: `Published pages — ${PORTAL_SERVICE_NAME}` }

export default function PublishedPagesPage() {
  return (
    <Page beforeContent={<PortalBreadcrumb items={[{ label: 'Published pages' }]} />}>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">Published pages</h1>
          <p className="nhsuk-body-l">
            These are the pages commissioners see on the NHS Commissioning Store. Some content comes from your product
            onboarding and cannot be changed here.
          </p>
          <PublishedPagesTable />
        </div>
      </div>
    </Page>
  )
}
