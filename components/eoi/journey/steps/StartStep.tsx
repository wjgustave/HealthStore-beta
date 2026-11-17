'use client'

import { useRouter } from 'next/navigation'
import { useEoiJourney } from '../EoiJourneyProvider'
import { BackLink, useStepHeadingFocus } from '../shared'
import { Button } from '@/components/nhsuk/Button'
import { InsetText } from '@/components/nhsuk/InsetText'

export default function StartStep() {
  const router = useRouter()
  const { app, basePath } = useEoiJourney()
  const headingRef = useStepHeadingFocus()

  return (
    <>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <BackLink href={`/apps/${app.slug}`} />
          <h1 ref={headingRef} tabIndex={-1} className="nhsuk-heading-xl">
            Express interest in {app.name}
          </h1>
          <InsetText text="This registers an expression of interest with the NHS HealthStore commissioning support team. It is not a purchase or a procurement award." />
          <p>
            We will ask for your details, what support you need and your timing. It takes about 2
            minutes. A member of the commissioning support team will then contact you.
          </p>
          <Button variant="brand" type="button" text="Continue" onClick={() => router.push(`${basePath}/details`)} />
        </div>
      </div>
    </>
  )
}
