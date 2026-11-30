import Link from 'next/link'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { Page } from '@/components/app/Page'

export const metadata = { title: 'Prior to patient appointment — NHS HealthStore' }

const PRIOR_LINKS = [
  {
    href: '/guidance-and-resources/prior-to-appointment/ardens-templates',
    title: 'Ensuring Ardens templates are updated to include digital therapeutics',
  },
  {
    href: '/guidance-and-resources/prior-to-appointment/self-management-and-remote-care',
    title: 'What we mean by Self-management, Remote Management and Remote Monitoring',
  },
  {
    href: '/guidance-and-resources/prior-to-appointment/patient-challenges',
    title: 'Recognition of the challenges that patients might have',
  },
] as const

export default function PriorToAppointmentPage() {
  return (
    <Page
      beforeContent={
        <PageBreadcrumb
          items={[
            { label: 'Guidance and resources', href: '/guidance-and-resources' },
            { label: 'Prior to patient appointment' },
          ]}
        />
      }
    >
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
        <h1 className="nhsuk-heading-xl">Prior to patient appointment</h1>
        <p className="nhsuk-lede-text">
          Preparation before the consultation — making sure your templates capture digital therapeutics, understanding
          the different models of remote care, and recognising the barriers some patients face.
        </p>

        <ul className="nhsuk-list nhsuk-list--bullet">
          {PRIOR_LINKS.map(item => (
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
