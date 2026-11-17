import type { Metadata } from 'next'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { ClearEoiForm } from './ClearEoiForm'

export const metadata: Metadata = {
  title: 'Clear EOI record – NHS HealthStore',
  description: 'Confirm clearing the organisation expression of interest record.',
}

export default function ClearEoiPage() {
  return (
    <div className="nhsuk-grid-row">
      <div className="nhsuk-grid-column-two-thirds">
        <PageBreadcrumb items={[{ label: 'Manage data', href: '/manage-data' }, { label: 'Clear EOI record' }]} />
        <ClearEoiForm />
      </div>
    </div>
  )
}
