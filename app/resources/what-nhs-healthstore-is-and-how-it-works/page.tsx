import Image from 'next/image'
import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('what-nhs-healthstore-is-and-how-it-works')

export default function WhatNhsHealthstoreIsAndHowItWorksPage() {
  return (
    <GuidancePage slug="what-nhs-healthstore-is-and-how-it-works">
      <h2 id="what-the-nhs-healthstore-is">What The NHS HealthStore is</h2>
      <p>
        The NHS HealthStore is an upcoming digital service being developed by NHS England. It aligns with the NHS
        10-Year Plan and enables NHS patients to easily access NHS-funded therapy through National Institute for Health
        and Care Excellence (NICE)-approved apps. These apps are sometimes called digital therapeutics (DTx), and they
        can help prevent, manage, or treat specific long-term health conditions.
      </p>
      <p>
        The NHS HealthStore makes clinically assured DTx easier to find. It ensures clinicians, commissioners and
        patients are well supported at every stage of their journey.
      </p>

      <h3>For commissioners</h3>
      <p>
        The NHS HealthStore connects suppliers of NICE-approved digital therapeutics (DTx) with commissioners such as
        staff at Integrated Care Boards (ICBs).
      </p>
      <p>The HealthStore helps commissioners to:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>
          view a catalogue of DTxs evaluated for clinical and cost-effectiveness by the National Institute for Health
          and Care Excellence (NICE)
        </li>
        <li>safely procure and roll out clinically effective digital health technologies at scale</li>
        <li>standardise funding and pricing, protecting NHS budgets</li>
        <li>
          reduce health inequalities by providing patients with access to the same high-quality, NICE-approved DTxs
          regardless of their location
        </li>
      </ul>

      <h3>For clinicians</h3>
      <p>
        When a commissioner begins using the NHS HealthStore, clinicians within their area can recommend digital
        therapeutics (DTx) to their patients.
      </p>
      <p>The NHS HealthStore helps clinicians by:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>providing a suite of clinically validated apps, wearables, and remote monitoring tools</li>
        <li>
          enabling clinicians to deliver first-line treatments and support for long-term health conditions while
          patients wait for appointments
        </li>
        <li>
          promoting patient self-management of minor symptoms and health tracking, enabling clinicians to focus their
          time and resources on complex cases that require direct, face-to-face intervention
        </li>
        <li>
          enabling them to track real-time health data (such as blood pressure or oxygen levels) self-reported by
          patients through their devices
        </li>
      </ul>

      <h2 id="using-nhs-healthstore">Using NHS HealthStore</h2>
      <h3>Start using NHS HealthStore</h3>
      <p>
        Your commissioning organisation will inform you when it joins The NHS HealthStore. You may be part of clinical
        conversations around what to commission and why.
      </p>
      <p>
        Once a digital therapeutic (DTx) has been commissioned via The NHS HealthStore, the commissioning organisation
        will tell you what DTx has been commissioned and when it will become available. We will provide guidance to help
        you integrate into the service.
      </p>

      <h3>A simplified NHS HealthStore workflow</h3>
      <p>There are five main components that make up The NHS HealthStore service flow; they are the:</p>
      <ul className="nhsuk-list nhsuk-list--bullet">
        <li>commissioner</li>
        <li>NHS HealthStore service</li>
        <li>clinical setting</li>
        <li>NHS App</li>
        <li>digital therapeutic (DTx) app</li>
      </ul>
      <p>This diagram shows how the entities relate throughout the journey, from commissioning to prescribing.</p>
      <figure className="nhsuk-image">
        <Image
          className="nhsuk-image__img"
          src="/images/healthstore-workflow-simplified.png"
          alt="Six stages in order. Commissioning body: procures a digital therapeutic via HealthStore Service. Primary or secondary care: agrees or adopts a clinical pathway for administering the digital therapeutic. Primary or secondary care: prescribes the digital therapeutic via their electronic health record using a DM+D drop down. HealthStore Service: receives the prescription and triggers an NHS App message. Patient's NHS App: notifies the patient and invites them to onboard. Digital therapeutic app: the patient downloads it and creates an account via NHS Login."
          width={901}
          height={243}
        />
        <figcaption className="nhsuk-image__caption">
          Simplified workflow showing the different organisations involved in prescribing a DTx.
        </figcaption>
      </figure>

      <h4>Example workflow: COPD annual review</h4>
      <p>This diagram shows a referral to a COPD DTx taking place at annual review.</p>

      <h4>Example workflow: referral via cohorting</h4>
      <p>
        This diagram shows a referral to a COPD DTx taking place via a population health management or cohorting route.
      </p>
    </GuidancePage>
  )
}
