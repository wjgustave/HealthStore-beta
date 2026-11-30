import { Card } from '@/components/nhsuk/Card'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { Page } from '@/components/app/Page'

export const metadata = { title: 'Guidance and resources — NHS HealthStore' }

const RESOURCES = [
  {
    href: '/guidance-and-resources/guidance',
    title: 'Training and guidance',
    description: 'Core training materials and guidance for recommending and deploying digital therapeutics.',
  },
  {
    href: '/guidance-and-resources/preparing-to-recommend',
    title: 'Preparing to recommend a DTx',
    description: 'What to check before recommending a digital therapeutic — suitability, pathway fit and local readiness.',
  },
  {
    href: '/guidance-and-resources/prior-to-appointment',
    title: 'Prior to patient appointment',
    description: 'Preparation steps before the consultation, including patient information and enrolment readiness.',
  },
  {
    href: '/guidance-and-resources/during-appointment',
    title: 'During patient appointment',
    description: 'How to introduce, explain and enrol a patient onto a digital therapeutic in clinic.',
  },
  {
    href: '/guidance-and-resources/after-appointment',
    title: 'After a patient appointment',
    description: 'Follow-up actions after enrolment — documentation, support contacts and early engagement checks.',
  },
  {
    href: '#',
    title: 'Long-term management of a DTx',
    description: 'Ongoing monitoring, review and pathway management once a digital therapeutic is in use.',
  },
] as const

export default function ResourcesPage() {
  return (
    <Page beforeContent={<PageBreadcrumb items={[{ label: 'Guidance and resources' }]} />}>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">Guidance and resources</h1>
          <p className="nhsuk-lede-text">
            Training and practical guidance for recommending, enrolling and managing digital therapeutics with patients.
          </p>
        </div>
      </div>
      <ul className="nhsuk-grid-row nhsuk-card-group">
        {RESOURCES.map((item) => (
          <li key={item.title} className="nhsuk-grid-column-one-third nhsuk-card-group__item">
            <Card
              variant="secondary"
              clickable
              href={item.href}
              heading={{ text: item.title, size: 'm' }}
              description={item.description}
            />
          </li>
        ))}
      </ul>
    </Page>
  )
}
