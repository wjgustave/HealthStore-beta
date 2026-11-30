import Link from 'next/link'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { Page } from '@/components/app/Page'

export const metadata = { title: 'During the appointment — NHS HealthStore' }

const DURING_LINKS = [
  {
    href: '/guidance-and-resources/during-appointment/how-dtx-improve-outcomes',
    title: 'How digital therapeutics (DTx) improve patient outcomes',
  },
  {
    href: '/guidance-and-resources/during-appointment/why-nhs-england-advocates-dtx',
    title: 'Why NHS England is an advocate of digital therapeutics (DTx)',
  },
  {
    href: '/guidance-and-resources/during-appointment/what-is-expected-of-patients',
    title: 'Make it clear what is expected of patients and keep it simple',
  },
  {
    href: '/guidance-and-resources/during-appointment/clinical-software-integration',
    title: 'Integration with clinical software',
  },
  {
    href: '/guidance-and-resources/during-appointment/overcoming-barriers',
    title: 'Overcoming barriers to using DTx',
  },
] as const

export default function DuringAppointmentPage() {
  return (
    <Page
      beforeContent={
        <PageBreadcrumb
          items={[{ label: 'Guidance and resources', href: '/guidance-and-resources' }, { label: 'During the appointment' }]}
        />
      }
    >
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
        <h1 className="nhsuk-heading-xl">During the appointment</h1>
        <p className="nhsuk-lede-text">
          What to cover in the consultation — the case for digital therapeutics, what to expect of patients, how the
          recommendation reaches them, and how to work around the barriers they may face.
        </p>

        <ul className="nhsuk-list nhsuk-list--bullet">
          {DURING_LINKS.map(item => (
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
