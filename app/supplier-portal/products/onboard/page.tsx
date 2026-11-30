import OnboardingFormsTable from '@/components/supplier-portal/OnboardingFormsTable'
import { PortalBreadcrumb } from '@/components/supplier-portal/PortalBreadcrumb'
import { PORTAL_PATHS, PORTAL_SERVICE_NAME } from '@/lib/supplierPortal'
import { Page } from '@/components/app/Page'

export const metadata = { title: `Product onboarding — ${PORTAL_SERVICE_NAME}` }

export default function ProductOnboardingPage() {
  return (
    <Page beforeContent={<PortalBreadcrumb items={[{ label: 'Product management', href: PORTAL_PATHS.products }, { label: 'Product onboarding' }]} />}>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">Product onboarding</h1>
          <p className="nhsuk-body-l">
            Each listed product has its own onboarding form. Answers you provide to questions within the form will be
            saved until you choose to submit them.
          </p>
          <OnboardingFormsTable />
        </div>
      </div>
    </Page>
  )
}
