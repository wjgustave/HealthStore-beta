import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('about-digital-therapeutics')

export default function AboutDigitalTherapeuticsAndNhsHealthStorePage() {
  return (
    <GuidancePage slug="about-digital-therapeutics">
      <p>Learn what NHS HealthStore is, how it works and why the NHS is using digital therapeutics.</p>
      <p>See the evidence that digital therapeutics work.</p>
      <p>Check what we mean by self-management, remote management and remote monitoring.</p>
    </GuidancePage>
  )
}
