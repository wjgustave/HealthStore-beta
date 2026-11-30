import Link from 'next/link'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { Page } from '@/components/app/Page'

export const metadata = { title: 'After a patient appointment — NHS HealthStore' }

const AFTER_LINKS = [
  {
    href: '/guidance-and-resources/after-appointment/continued-access-to-alternative-care',
    title: 'Continued access to alternative care',
  },
  {
    href: '/guidance-and-resources/after-appointment/clinical-responsibility',
    title: 'Clinical responsibility',
  },
] as const

export default function AfterAppointmentPage() {
  return (
    <Page
      beforeContent={
        <PageBreadcrumb
          items={[{ label: 'Guidance and resources', href: '/guidance-and-resources' }, { label: 'After a patient appointment' }]}
        />
      }
    >
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
        <h1 className="nhsuk-heading-xl">After a patient appointment</h1>
        <p className="nhsuk-lede-text">
          What happens once the consultation has ended — the care a patient is entitled to if they choose not to use a
          digital therapeutic, and who holds clinical responsibility from that point on.
        </p>

        <ul className="nhsuk-list nhsuk-list--bullet">
          {AFTER_LINKS.map(item => (
            <li key={item.title}>
              <Link className="nhsuk-link" href={item.href}>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </Page>
  )
}
