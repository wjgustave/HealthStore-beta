import type { Metadata } from 'next'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { ClearPortalDataForm } from './ClearPortalDataForm'
import { Page } from '@/components/app/Page'

export const metadata: Metadata = {
  title: 'Clear data – NHS HealthStore',
  description: 'Confirm clearing supplier portal data saved in this browser.',
}

export default function ClearPortalDataPage() {
  return (
    <Page beforeContent={<PageBreadcrumb items={[{ label: 'Clear data' }]} />}>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <ClearPortalDataForm />
        </div>
      </div>
    </Page>
  )
}
