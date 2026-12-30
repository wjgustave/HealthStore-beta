import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('clinical-responsibility-and-escalation')

export default function ClinicalResponsibilityAndEscalationPage() {
  return (
    <GuidancePage slug="clinical-responsibility-and-escalation">
      <h2 id="clinical-responsibility">Clinical responsibility</h2>
      <p>
        Over time, some patients will experience exacerbations of their condition, and others will report changes in how
        they feel or respond to treatment.
      </p>
      <p>
        When patients access digital therapeutics (DTx) via the NHS HealthStore, the named supervising clinician retains
        ultimate clinical responsibility for managing a patient&apos;s condition.
      </p>
      <p>
        If a DTx is integrated into a care pathway, the clinician who recommends it or links the patient to it retains
        the duty of care to monitor suitability.
      </p>
      <p>
        During an exacerbation, if a patient ends up in secondary care, the secondary care team become responsible until
        the patient is discharged back into primary care.
      </p>

      <h2 id="how-to-escalate-a-patients-worsening-condition-while-using-a-digital-therapeutic-dtx">
        How to escalate a patient&apos;s worsening condition while using a digital therapeutic (DTx)
      </h2>
      <p>
        A digital therapeutic (DTx) should not be used in an emergency. If a patient&apos;s symptoms worsen, they
        should:
      </p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>contact their doctor</li>
        <li>call 111 for urgent advice</li>
        <li>call 999 in an emergency</li>
      </ul>
    </GuidancePage>
  )
}
