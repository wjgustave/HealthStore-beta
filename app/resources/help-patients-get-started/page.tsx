import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('help-patients-get-started')

export default function HelpPatientsGetStartedPage() {
  return (
    <GuidancePage slug="help-patients-get-started">
      <p>Support patients who need help to start using a digital therapeutic.</p>
      <p>
        Find ways to overcome the barriers some patients face, such as in-person help and working with local partners.
      </p>
      <p>Help patients who do not have the NHS App or a smartphone.</p>
    </GuidancePage>
  )
}
