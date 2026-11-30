import { notFound } from 'next/navigation'
import { InsetText } from '@/components/nhsuk/InsetText'
import SupplierOnboardingTaskList from '@/components/supplier-onboard/SupplierOnboardingTaskList'
import { PortalBreadcrumb } from '@/components/supplier-portal/PortalBreadcrumb'
import { ONBOARDING_NOTICE, SERVICE_NAME } from '@/lib/supplierOnboarding'
import { ONBOARDING_FORMS, PORTAL_PATHS, findOnboardingForm } from '@/lib/supplierPortal'
import { Page } from '@/components/app/Page'

type Params = Promise<{ formId: string }>

export function generateStaticParams() {
  return ONBOARDING_FORMS.map((f) => ({ formId: f.id }))
}

export async function generateMetadata({ params }: { params: Params }) {
  const form = findOnboardingForm((await params).formId)
  return { title: `${form ? `${form.productName} — ` : ''}${SERVICE_NAME} — NHS HealthStore` }
}

/**
 * Product onboarding form — task list page for one product.
 * NHS "Complete multiple tasks" pattern:
 * https://service-manual.nhs.uk/design-system/patterns/complete-multiple-tasks
 */
export default async function SupplierOnboardFormPage({ params }: { params: Params }) {
  const form = findOnboardingForm((await params).formId)
  if (!form) notFound()

  return (
    <Page
      beforeContent={
        <PortalBreadcrumb
          items={[
            { label: 'Product management', href: PORTAL_PATHS.products },
            { label: 'Product onboarding', href: PORTAL_PATHS.onboard },
            { label: form.productName },
          ]}
        />
      }
    >
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">
            <span className="nhsuk-caption-l">{form.productName}</span>
            {SERVICE_NAME}
          </h1>
          <p className="nhsuk-body-l">
            Complete the numbered tasks to onboard your product onto the NHS HealthStore. You can
            complete the tasks in any order and return to this page at any time.
          </p>
          <InsetText text={ONBOARDING_NOTICE} />
          <SupplierOnboardingTaskList formId={form.id} />
        </div>
      </div>
    </Page>
  )
}
