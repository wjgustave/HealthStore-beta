import { Fragment } from 'react'
import Link from 'next/link'
import { GuidancePage } from '@/components/resources/GuidancePage'
import { GUIDANCE_GROUPS, guidanceHref, guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata()

export default function GuidanceAndResourcesPage() {
  return (
    <GuidancePage>
      <p>This guidance helps you to:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>set up digital therapeutics in your service</li>
        <li>prescribe them to patients</li>
        <li>support patients who use them</li>
      </ul>

      <h2>Who it&apos;s for</h2>
      <p>NHS HealthStore guidance and resources is for anyone:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>planning or setting up care using digital therapeutics</li>
        <li>delivering care with digital therapeutics</li>
      </ul>

      {GUIDANCE_GROUPS.map(group => (
        <Fragment key={group.title}>
          <h2>{group.title}</h2>
          <p>{group.description}</p>
          <ul className="nhsuk-list nhsuk-list--bullet">
            {group.pages.map(page => (
              <li key={page.slug}>
                <Link className="nhsuk-link" href={guidanceHref(page.slug)}>
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
    </GuidancePage>
  )
}
