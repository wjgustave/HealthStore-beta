import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('prescribe-a-digital-therapeutic-to-a-patient')

export default function PrescribeADigitalTherapeuticPage() {
  return (
    <GuidancePage slug="prescribe-a-digital-therapeutic-to-a-patient">
      <p>Identify which patients are suitable for a digital therapeutic.</p>
      <p>Introduce it to your patient in a short conversation.</p>
      <p>Prescribe it in your clinical software and see what the patient receives next.</p>
    </GuidancePage>
  )
}
