import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('if-a-patient-chooses-not-to-use-a-digital-therapeutic')

export default function IfAPatientChoosesNotToUseADigitalTherapeuticPage() {
  return (
    <GuidancePage slug="if-a-patient-chooses-not-to-use-a-digital-therapeutic">
      <h2 id="continued-access-to-alternative-care">Continued access to alternative care</h2>
      <p>
        If a patient does not want to use or continue to use a digital therapeutics (DTx) app within the NHS, a
        clinician will still offer standard, non-digital, or face-to-face treatment alternatives. Declining to use a
        digital therapeutic app does not affect a patient&apos;s entitlement to high-quality, standard NHS care.
      </p>

      <h2 id="if-a-patient-chooses-not-to-use-a-digital-therapeutic-dtx">
        If a patient chooses not to use a digital therapeutic (DTx)
      </h2>
      <p>
        If a patient chooses not to use their digital therapeutic (DTx), their NHS care will continue without the
        additional support their DTx offers.
      </p>
      <p>They can contact the healthcare provider who prescribed the DTx if they:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>choose not to use it</li>
        <li>need help deciding if it’s right for them</li>
        <li>would like to discuss other care options</li>
      </ul>
    </GuidancePage>
  )
}
