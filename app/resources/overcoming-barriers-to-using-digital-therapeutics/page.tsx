import Link from 'next/link'
import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('overcoming-barriers-to-using-digital-therapeutics')

const KINGS_FUND_HREF =
  'https://www.kingsfund.org.uk/insight-and-analysis/long-reads/digital-exclusion-inclusion-health-care'

function KingsFundLink() {
  return (
    <Link href={KINGS_FUND_HREF} className="nhsuk-link">
      The King&apos;s Fund: Moving from digital exclusion to inclusion in digital health and care
    </Link>
  )
}

export default function OvercomingBarriersToUsingDigitalTherapeuticsPage() {
  return (
    <GuidancePage slug="overcoming-barriers-to-using-digital-therapeutics">
      <h2 id="recognition-of-the-challenges-patients-might-have">
        Recognition of the challenges patients might have
      </h2>
      <p>
        NHS England is working hard to make digital therapeutics (DTx) within the NHS App easily accessible to its
        users. We recognise that not everyone owns a digital device or feels confident using digital apps, and that some
        DTx app users are older, disabled, or have little support. Additionally, we understand that some people find it
        difficult to locate, understand, and use basic health information and services.
      </p>

      <p>A clinician can support a patient by:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>directing patients to locations with reliable internet and mobile data</li>
        <li>providing onboarding guidance</li>
        <li>helping patients to navigate the DTx or understand automated medical advice</li>
        <li>monitoring patient progress</li>
      </ul>

      <p>NHS England&apos;s digital content supports patients by:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>informing patients how personal health data is stored, shared, or secured</li>
        <li>providing guidance on how to use a DTx effectively</li>
      </ul>

      <h2 id="overcoming-barriers-to-using-digital-therapeutics-dtx">
        Overcoming barriers to using digital therapeutics (DTx)
      </h2>
      <p>
        Refer to{' '}
        <Link href="/resources/case-studies-and-best-practice" className="nhsuk-link">
          Case studies and best practice
        </Link>{' '}
        for more examples of best practice.
      </p>

      <h3>Assessing a patient&apos;s digital capabilities</h3>
      <p>
        By assessing a patient&apos;s digital capabilities as part of routine clinical contact, practitioners can
        increase the likelihood of the care pathway being well matched to the patient&apos;s digital capabilities.
      </p>
      <p>
        At the Roxton Practice in North East Lincolnshire, they implemented a formal scoring system showing patients&apos;
        digital capabilities.
      </p>
      <p>
        This was then incorporated into pathways that would define the type of communications each patient would
        receive.
      </p>
      <p>More resources:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>
          <Link href="/resources/case-studies-and-best-practice#find-ways-of-understanding-patients-digital-capabilities" className="nhsuk-link">
            Find ways of understanding patients&apos; digital capabilities
          </Link>
        </li>
        <li>
          <KingsFundLink />
        </li>
      </ul>

      <h3>Using in-person help to support adoption</h3>
      <p>
        Systematic and targeted in-person help can support people in onboarding to apps. This help can be provided by
        people with limited clinical training.
      </p>
      <p>More resources:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>
          <Link href="/resources/case-studies-and-best-practice#using-targeted-human-support-to-enable-digital-inclusion" className="nhsuk-link">
            Using targeted human support to enable digital inclusion
          </Link>
        </li>
        <li>
          <KingsFundLink />
        </li>
      </ul>

      <h3>Working with local partners and third-sector organisations</h3>
      <p>
        Many practices that have successfully helped people onboard to DTx using the NHS App have worked with other
        organisations within their neighbourhood or local area. This multi-agency approach enables the sharing and
        addressing of complex health and care needs.
      </p>
    </GuidancePage>
  )
}
