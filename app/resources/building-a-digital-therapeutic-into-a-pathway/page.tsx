import Link from 'next/link'
import { DoDontList } from '@/components/resources/DoDontList'
import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('building-a-digital-therapeutic-into-a-pathway')

export default function BuildingADigitalTherapeuticIntoAPathwayPage() {
  return (
    <GuidancePage slug="building-a-digital-therapeutic-into-a-pathway">
      <h2 id="embedding-digital-therapeutics-dtx-into-a-service-or-pathway">
        Embedding digital therapeutics (DTx) into a service or pathway
      </h2>
      <p>
        From research, we know that digital therapeutics (DTx) are most successful when embedded into a clinical
        pathway. Patients are referred to a clinical service, and the DTx app is built into that service.
      </p>
      <p>
        When patients are introduced to DTx, but do not receive ongoing support in using them, the benefits of DTx are
        often unclear. An unsupported rollout also risks widening health inequalities.
      </p>
      <p>
        <Link
          href="https://www.kingsfund.org.uk/insight-and-analysis/long-reads/digital-exclusion-inclusion-health-care"
          className="nhsuk-link"
        >
          Read more from The King&apos;s Fund: Moving from digital exclusion to inclusion in digital health and care
        </Link>
      </p>

      <DoDontList
        title="Do"
        type="tick"
        items={[
          'make the digital tool part of an existing care pathway',
          'give one named clinician charge of the whole pathway',
          'place the most support where the need is greatest',
        ]}
      />

      <DoDontList
        title="Do not"
        type="cross"
        items={[
          'refer a DTx to a patient without offering ongoing support',
          'leave it unclear as to who is responsible for safety',
          'assume a digital-only service is accessible to everyone',
        ]}
      />

      <h2 id="clinical-and-information-governance">Clinical and information governance</h2>
      <h3>Exemplar pathways</h3>
      <p>
        The NHS HealthStore has worked with clinical bodies and the Getting It Right First Time (GIRFT) group to develop
        exemplar GIRFT pathways when using The NHS HealthStore. Following these pathways is strongly advised but is not
        mandatory.
      </p>

      <h3>Clear clinical lead</h3>
      <p>Each pathway will need its own clinical lead.</p>

      <h3>Information governance</h3>
      <p>
        Clinical pathways will be subject to the normal information governance rules. Your organisation may, however,
        benefit from umbrella legal and data-sharing agreements established between the commissioner and The NHS
        HealthStore as part of its participation in the service.
      </p>
    </GuidancePage>
  )
}
