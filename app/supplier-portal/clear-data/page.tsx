import type { Metadata } from 'next'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { ClearPortalDataForm } from './ClearPortalDataForm'

export const metadata: Metadata = {
  title: 'Clear data – NHS HealthStore',
  description: 'Confirm clearing supplier portal data saved in this browser.',
}

export default function ClearPortalDataPage() {
  return (
    <div className="nhsuk-grid-row">
      <div className="nhsuk-grid-column-two-thirds">
        <PageBreadcrumb items={[{ label: 'Clear data' }]} />
        <ClearPortalDataForm />
      </div>
    </div>
  )
}
