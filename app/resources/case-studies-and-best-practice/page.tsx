import Link from 'next/link'
import { DoDontList } from '@/components/resources/DoDontList'
import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('case-studies-and-best-practice')

export default function CaseStudiesAndBestPracticePage() {
  return (
    <GuidancePage slug="case-studies-and-best-practice">
      <p>
        The following case studies show what successful digital therapeutics (DTx) deployment looks like in practice.
      </p>
      <p>
        These case studies draw on examples from Roxton Practice in North East Lincolnshire, Airedale NHS Foundation
        Trust in West Yorkshire and the Cornwall and Scilly Integrated Care Board (ICB). The case studies provide
        information to help you understand which positive actions contributed to good outcomes for patients and clinical
        teams.
      </p>

      <h2 id="find-ways-of-understanding-patients-digital-capabilities">
        Find ways of understanding patients&apos; digital capabilities
      </h2>
      <p>
        Before recommending a digital therapeutic (DTx), the Roxton Practice assesses each patient, to better understand
        their digital capabilities.
      </p>
      <p>
        The practice asked all 12,500 of its patients (using communication methods that included face-to-face, phone,
        letter, text and online) about their confidence in and preferences for digital care.
      </p>
      <p>
        Patient responses were used to assign each patient a digital readiness level, reflected in their health record,
        and staff use the information to determine how best to reach that patient. A digitally confident person might
        receive a link, and someone less confident might be offered a paper form to complete or face-to-face help.
      </p>
      <p>
        All information obtained is incorporated into the NHS Electronic Patient Record (EPR), and clinicians and
        practice staff must keep it up to date.
      </p>

      <DoDontList
        title="Do"
        type="tick"
        items={[
          'check each patient’s digital confidence before suggesting a DTx',
          'record the patient’s ‘readiness’ in their health record',
          'keep the digital readiness level up to date, in recognition that digital confidence and ability can change over time',
        ]}
      />

      <DoDontList
        title="Do not"
        type="cross"
        items={[
          'assume capability based on someone’s age or background',
          'let the readiness level override the patient’s choice',
          'assume that you will contact everyone in the same way',
        ]}
      />

      <h2 id="using-targeted-human-support-to-enable-digital-inclusion">
        Using targeted human support to enable digital inclusion
      </h2>
      <p>
        The Roxton Practice, a large National Health Service (NHS) general practitioner (GP) practice, offers multiple
        ways to access digital therapeutics (DTx), recognising that no single digital route suits everyone.
      </p>
      <p>
        The practice learned that electronic devices fixed to waiting room walls were ineffective, and people who needed
        help did not come forward. What did work was combining technology with human-to-human support.
      </p>
      <p>
        People can use their own phone or computer to access care and share their data. Or they can use a community
        computer or a device at a GP surgery, library, pharmacy or workplace, with someone on hand to help. People move
        between these environments as their needs change.
      </p>
      <p>
        The practice trained helpers and volunteer support workers (sometimes called Care Connectors or Care Navigators)
        to support patients in locations they already visit. They can help patients set up the NHS App, which they can
        use to track their long-term health condition and submit readings.
      </p>
      <p>
        The practice found that using non-clinical staff to assist people with technology in the waiting areas has huge
        benefits. The practice is now considering how to reorganise its lobby areas to offer more rooms for private
        one-to-one digital support.
      </p>

      <DoDontList
        title="Do"
        type="tick"
        items={[
          'offer high-tech, low-tech and ‘no-tech’ ways to use the same service',
          'place trained helpers in locations where people already go, like libraries',
          'let people move between environments as their needs change',
        ]}
      />

      <DoDontList
        title="Don't"
        type="cross"
        items={[
          'assume people have an electronic device, data or confidence',
          'leave technology in public places with no one to help',
          'assume a digital-first rollout of DTx reaches those who need care most',
        ]}
      />

      <h2 id="utilising-local-partners-and-third-sector-organisations-to-help-deliver-digital-inclusion-work">
        Utilising local partners and third-sector organisations to help deliver digital inclusion work
      </h2>
      <p>
        When the Cornwall and Scilly Integrated Care Board (ICB) ran a 6-month campaign to get more patients onto COPD
        healthcare pathways using digital therapeutics (DTx), they took a multi-agency approach.
      </p>
      <p>
        By working with the local council, charities, and primary and secondary care, the ICB were able to reach more
        patients, offering them tailored support. Some national charities also provide support for those less digitally
        confident.
      </p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>
          <Link
            href="https://www.goodthingsfoundation.org/"
            className="nhsuk-link"
          >
            Good Things Foundation
          </Link>
        </li>
        <li>
          <Link
            href="https://digitalpovertyalliance.org/"
            className="nhsuk-link"
          >
            Digital Poverty Alliance
          </Link>
        </li>
      </ul>

      <h2 id="make-it-clear-what-is-expected-of-patients-and-keep-it-simple">
        Make it clear what is expected of patients and keep it simple
      </h2>
      <p>Using digital therapeutics (DTx) for remote monitoring.</p>
      <p>
        In West Yorkshire, patients used MyCare24, a COPD remote monitoring service that ran from Airedale Hospital in
        2021. Patients used the Luscii app, with remote monitoring via a &lsquo;virtual hospital&rsquo; model.
      </p>
      <p>
        Each day, patients provided two readings (pulse and oxygen level, using an oximeter). If a person&apos;s
        readings were out of a safe range, the virtual team were alerted to assist. As one nurse put it, a patient can
        enter a reading at 3am and know someone will call them if there is a concern.
      </p>
      <p>
        The results were positive. Across 232 patients, comparing the six months before and after they began using the
        app, COPD-related hospital days fell by 63% and emergency admissions by 29%.
      </p>
    </GuidancePage>
  )
}
