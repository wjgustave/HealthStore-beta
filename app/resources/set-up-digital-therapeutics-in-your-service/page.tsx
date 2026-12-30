import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('set-up-digital-therapeutics-in-your-service')

export default function SetUpDigitalTherapeuticsPage() {
  return (
    <GuidancePage slug="set-up-digital-therapeutics-in-your-service">
      <p>Put the right things in place before you start prescribing digital therapeutics.</p>
      <p>
        Build a digital therapeutic into a service or pathway, and check the clinical and information governance that
        applies.
      </p>
      <p>Update your Ardens templates so they record digital therapeutics.</p>
    </GuidancePage>
  )
}
