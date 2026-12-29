import Link from 'next/link'
import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('patients-without-the-nhs-app-or-a-smartphone')

export default function PatientsWithoutTheNhsAppOrASmartphonePage() {
  return (
    <GuidancePage slug="patients-without-the-nhs-app-or-a-smartphone">
      <h2 id="if-a-patient-does-not-have-the-nhs-app-installed">If a patient does not have the NHS App installed</h2>
      <p>
        Patients without the NHS app installed will receive an SMS message. They may need help installing the app and
        obtaining P9 verification.
      </p>
      <p>There are several resources available to help people install the NHS App including:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>
          <Link href="https://digital.nhs.uk/services/nhs-app/toolkit/step-by-step-guide" className="nhsuk-link">
            NHS App step by step
          </Link>
        </li>
        <li>
          <Link href="https://www.nhs.uk/nhs-app/setting-up/" className="nhsuk-link">
            setting up the NHS App
          </Link>
        </li>
      </ul>
      <p>
        Research shows that while many people struggle to install an app, they usually become skilled at using it with
        someone’s help. Some clinical settings have successfully used non-clinical ‘Care Connectors’ or &apos;Digital
        Navigators&apos; to help onboard people.
      </p>

      <h2 id="patients-who-do-not-use-smartphones">Patients who do not use smartphones</h2>
      <p>
        Some DTx apps can be used via desktop or laptop-based browsers. The NHS App can also be accessed via desktop
        or laptop-based browsers.
      </p>

      <h2 id="fallbacks-and-non-digital-routes">Fallbacks and non-digital routes</h2>
      <p>[Content to be added — including SMS diagram and letter fallback routes.]</p>
    </GuidancePage>
  )
}
