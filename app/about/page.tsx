import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { DoDontList } from '@/components/resources/DoDontList'

export const metadata = { title: 'About – NHS HealthStore' }

/** NHS content page: breadcrumb, small main wrapper, two-thirds reading column. */
export default function AboutPage() {
  return (
    <div className="nhsuk-width-container">
      <PageBreadcrumb items={[{ label: 'About' }]} />
      <div className="nhsuk-main-wrapper nhsuk-main-wrapper--s">
        <div className="nhsuk-grid-row">
          <article className="nhsuk-grid-column-two-thirds">
            <h1 className="nhsuk-heading-xl">About</h1>
            <p>
              NHS England&apos;s HealthStore is a national service being developed to help NHS organisations commission,
              implement and use evidence-based digital therapeutics (DTx). It brings together capabilities for product
              discovery and evaluation, supplier onboarding, patient enrolment and reporting, helping digital therapeutics
              become part of existing NHS care models.
            </p>
            <p>
              Supporting the ambitions of the government&apos;s 10-Year Health Plan, HealthStore aims to address the
              barriers that make it difficult for the NHS to onboard digital therapeutics consistently and at scale. It
              brings together national infrastructure, assurance, commissioning capabilities, data insights and
              implementation support to make digital therapeutics easier to commission and embed into existing NHS care
              models.
            </p>
            <p>
              The NHS HealthStore supports suppliers in making their products available to the NHS, commissioners in
              evaluating digital therapeutics, clinical teams in onboarding eligible patients and patients in accessing
              their digital therapeutics through supported NHS journeys, including the NHS App.
            </p>

            <h2>Benefits</h2>
            <p>
              The NHS HealthStore brings together the products, infrastructure, assurance and support needed to make digital
              therapeutics easier to commission, implement, onboard and scale across the NHS.
            </p>
            <DoDontList
              title="The service is designed to:"
              type="tick"
              items={[
                'support commissioners to make informed decisions about evidence-based digital therapeutics that meet the needs of their local populations',
                'reduce duplication and support greater consistency in commissioning, assurance and implementation activities across the NHS',
                'support NHS organisations and clinical teams to embed digital therapeutics into existing care models',
                'provide a consistent national approach for suppliers to make their digital therapeutics available to the NHS',
                'provide patients with a trusted and accessible route to access and get started with their prescribed digital therapeutic through the NHS App',
                'enable proactive, personalised care, supporting patients to manage their health and participate more actively in their treatment',
                'provide data and insights into digital therapeutic onboarding, patient engagement and service activity to support evaluation, commissioning decisions and ongoing improvement',
              ]}
            />

            <h2>Who this service is for</h2>
            <p>
              NHS HealthStore is designed to support suppliers, commissioners, clinicians, NHS service teams and patients,
              recognising the different roles each plays in the successful onboarding of digital therapeutics.
            </p>

            <h2>How the NHS HealthStore supports these roles</h2>
            <p>The NHS HealthStore supports:</p>
            <ul className="nhsuk-list nhsuk-list--bullet">
              <li>
                commissioners in discovering evidence-based digital therapeutics, accessing relevant clinical evidence and
                assurance information, and making informed commissioning decisions based on the needs of their local
                populations
              </li>
              <li>
                clinicians and NHS service teams to identify and recommend appropriate digital therapeutics, embed them into
                existing care pathways and support patients in their use as part of routine NHS care
              </li>
              <li>
                patients to access and begin using a digital therapeutic(s) prescribed by their healthcare professional
                through a trusted and accessible NHS experience
              </li>
              <li>
                suppliers to make their digital therapeutics available to the NHS through a consistent national approach to
                assurance, commissioning, onboarding and technical integration
              </li>
            </ul>
            <p>
              HealthStore is designed to support informed decision-making through access to relevant clinical evidence, the
              National Institute for Health and Care Excellence (NICE) guidance where applicable, and appropriate regulatory
              and NHS assurance information.
            </p>

            <h2>Service availability</h2>
            <p>
              The NHS HealthStore is being introduced in stages, beginning with a restricted Private Beta involving selected
              NHS organisations and digital therapeutic suppliers. Further information about availability, access
              arrangements and participating organisations will be provided as the service develops.
            </p>

            <h2>How to access this service</h2>
            <p>
              Access to HealthStore depends on the user&apos;s role and the part of the service they need. Commissioners
              will access a dedicated Commissioning Store, clinical teams will use the relevant patient enrolment service,
              and patients will be supported through NHS patient journeys, including the NHS App where applicable.
            </p>

            <h2>How users of NHS HealthStore will interact with the service once it&apos;s live</h2>
            <p>How users access and interact with the service will depend on their roles.</p>
            <p>Patients will:</p>
            <ul className="nhsuk-list nhsuk-list--bullet">
              <li>
                be able to access the digital therapeutic(s) prescribed by their healthcare professional as part of their
                NHS care
              </li>
              <li>
                receive a message in the NHS App from NHS Notify, with information about their prescribed digital
                therapeutic
              </li>
              <li>
                follow a link to NHS HealthStore, where they will be guided through the necessary steps to access and set up
                their prescribed digital therapeutic
              </li>
              <li>
                be directed to their prescribed digital therapeutic provided by the supplier, using NHS login where
                supported
              </li>
            </ul>
            <p>
              Access to digital therapeutics will depend on clinical suitability, local commissioning arrangements and
              availability within the patient&apos;s care model.
            </p>
            <p>Commissioners will be able to:</p>
            <ul className="nhsuk-list nhsuk-list--bullet">
              <li>access a dedicated NHS HealthStore service to discover available digital therapeutics</li>
              <li>review relevant clinical evidence and assurance information</li>
              <li>support commissioning and implementation decisions based on the needs of their local populations</li>
            </ul>
            <p>Authorised clinicians and NHS service teams will be supported:</p>
            <ul className="nhsuk-list nhsuk-list--bullet">
              <li>to incorporate digital therapeutics into existing healthcare models</li>
              <li>
                to onboard eligible patients onto appropriate digital therapeutics as part of locally agreed clinical models
                and governance arrangements
              </li>
            </ul>
            <p>Suppliers will be supported through:</p>
            <ul className="nhsuk-list nhsuk-list--bullet">
              <li>a consistent national approach to assurance</li>
              <li>
                onboarding and technical integration that enables their digital therapeutics to be made available through
                HealthStore
              </li>
            </ul>

            <h2>Contact us</h2>
            <p>Contact information for suppliers, ICBs, commissioners, clinicians and patients.</p>

            <h3>Suppliers</h3>
            <p>
              To onboard your DTx product to our Application Programming Interface (API), you must register for digital
              onboarding. We&apos;ll ask you for the information we need to assess and approve your use of HealthStore.
            </p>
            <p>
              Follow the instructions on the{' '}
              <a
                className="nhsuk-link"
                href="https://digital.nhs.uk/developer/assurance/digital-assurance-for-apis-and-services"
              >
                Digital assurance for APIs and services
              </a>{' '}
              page to:
            </p>
            <ul className="nhsuk-list nhsuk-list--bullet">
              <li>register your account</li>
              <li>set up your organisation and team</li>
              <li>add your product</li>
            </ul>
            <p>
              If you are a supplier who would like to make us aware of a change affecting your service or product in the
              live environment, use the{' '}
              <a
                className="nhsuk-link"
                href="https://www.support.digitalservices.nhs.uk/csm?id=sc_cat_item&sys_id=31dcb4c21b233410892d4046b04bcb0d"
              >
                Change Notification Form
              </a>
              . If you do not yet have a Portal account, select &lsquo;Don&apos;t have an account, Register&rsquo; at the
              bottom of the form and then select the &lsquo;Change Notification Form&rsquo; link again.
            </p>

            <h3>ICBs and suppliers</h3>
            <p>
              If you are an Integrated Care Board (ICB) or supplier who has a product onboarding query, email:{' '}
              <a className="nhsuk-link" href="mailto:england.dtx@nhs.net">
                england.dtx@nhs.net
              </a>
            </p>

            <h3>Clinicians, suppliers or commissioners</h3>
            <p>
              If you are a clinician, supplier, or commissioner who needs help with the service, use the{' '}
              <a
                className="nhsuk-link"
                href="https://www.support.digitalservices.nhs.uk/csm?id=sc_cat_item&sys_id=35f96073fbf01b100228fbb5aeefdcb0&sysparm_category=09c16d2f973b92d0dd80f2df9153afc4"
              >
                Contact us
              </a>{' '}
              form. If you do not yet have a Portal account, select &lsquo;Don&apos;t have an account, Register&rsquo; at
              the bottom of the form and then select the &lsquo;Contact us&rsquo; form link again.
            </p>

            <h3>Patients</h3>
            <p>
              If you are a patient who needs technical support using the NHS App, go to{' '}
              <a className="nhsuk-link" href="https://www.nhs.uk/contact-us/nhs-app-contact-us/">
                Get technical support
              </a>
              .
            </p>
          </article>
        </div>
      </div>
    </div>
  )
}
