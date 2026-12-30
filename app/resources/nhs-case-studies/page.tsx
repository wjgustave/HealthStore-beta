import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('nhs-case-studies')

export default function CaseStudiesPage() {
  return (
    <GuidancePage slug="nhs-case-studies">
      <p>See how NHS organisations have put digital therapeutics into practice.</p>
      <p>Learn from Roxton Practice, Airedale NHS Foundation Trust and Cornwall and Scilly Integrated Care Board.</p>
      <p>
        Use their experience to assess patients&apos; digital capabilities, offer in-person support, work with local
        partners and run remote monitoring.
      </p>
    </GuidancePage>
  )
}
