import type { Metadata } from 'next'
import { Button } from '@/components/nhsuk/Button'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'

export const metadata: Metadata = {
  title: 'Manage data – NHS HealthStore',
  description: 'Clear organisation data stored by the NHS HealthStore.',
}

export default function ManageDataPage() {
  return (
    <div className="nhsuk-grid-row">
      <div className="nhsuk-grid-column-two-thirds">
        <PageBreadcrumb items={[{ label: 'Manage data' }]} />
        <h1 className="nhsuk-heading-l">Manage organisation data</h1>
        <p>Select which data to clear for your organisation. This will permanently delete the records for all users in your organisation.</p>
        <Button href="/manage-data/clear-eoi" variant="warning" text="Clear EOI record" />
      </div>
    </div>
  )
}
