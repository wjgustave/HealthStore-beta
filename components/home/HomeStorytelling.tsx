import Link from 'next/link'
import { ActionLink } from '@/components/nhsuk/ActionLink'
import { Images } from '@/components/nhsuk/Images'
import { ProcessSteps } from '@/components/storytelling'

const WHAT_WE_DO = [
  {
    title: 'Reduce assurance duplication',
    body: 'We hold supplier-completed DTAC and assurance evidence centrally. We make assurance easier and faster by providing access to source documents to support your local assurance processes.',
  },
  {
    title: 'Shorter procurement lead times',
    body: 'Each product comes with a buyer pack: route notes, standard terms and pricing for verified NHS buyers. It’s designed to cut procurement lead time from months to weeks.',
  },
  {
    title: 'Deployment playbooks and guidance',
    body: 'Each product has implementation guidance for the integration process. From staffing needs to go-live timelines and offers supplier support.',
  },
  {
    title: 'Trackable benefits and performance',
    body: 'Once a product is commissioned and live, the HealthStore Reporting Service will show activation, retention and outcomes, benchmarked against peer deployments.',
  },
]

const HOW_IT_WORKS = [
  {
    title: 'Discover the keys to success',
    description: (
      <>
        <p>Eligible cohorts, coverage gaps, admission volumes and modelled impact ranges — all sourced and dated.</p>
        <ActionLink href="/guidance-and-resources" text="Resources and guidance" />
      </>
    ),
    media: <Images src="/images/how-it-works-step-1.png" alt="" />,
  },
  {
    title: 'Explore and compare products',
    description: 'Side-by-side comparison of products for your pathway: evidence, service model, cost, implementation burden and route to buy.',
    media: <Images src="/images/how-it-works-step-2.png" alt="" />,
  },
  {
    title: 'Get support to commission',
    description: 'We’ll manage buyer materials, supplier introductions and governance guidance.',
    media: <Images src="/images/how-it-works-step-3.png" alt="" />,
  },
  {
    title: 'Track outcomes and improve',
    description: 'We’ll ensure your workspace shows deployment performance, peer benchmarks and benefit accrual, with alerts when something needs attention.',
    media: <Images src="/images/how-it-works-step-4.png" alt="" />,
  },
]

const PATHWAYS = [
  { href: '/catalogue/copd-and-pulmonary-rehab', title: 'COPD and pulmonary rehab', tags: ['HTG736', 'HTG718'] },
  { href: '/catalogue/cardiac-rehabilitation', title: 'Cardiac rehabilitation', tags: ['HTG761'] },
]

/**
 * Storytelling intro for the public home (what we do / how it works / pathways).
 * Each section is a full-width band (white `app-band`, or the page grey) holding an NHS width
 * container. Inside: `.nhsuk-heading-l` titles, intros in a two-thirds column,
 * a single full-width column for each heading and paragraph,
 * and steps whose numbers are blue circles.
 */
export function HomeStorytelling() {
  return (
    <>
      <section aria-labelledby="home-what-heading" className="app-band">
        <div className="nhsuk-width-container nhsuk-main-wrapper">
          <div className="nhsuk-grid-row">
            <div className="nhsuk-grid-column-two-thirds">
              <h2 id="home-what-heading" className="nhsuk-heading-l">What the NHS HealthStore addresses</h2>
            </div>
          </div>
          <div className="nhsuk-grid-row">
            {WHAT_WE_DO.map((item) => (
              <div key={item.title} className="nhsuk-grid-column-full">
                <h3 className="nhsuk-heading-m">{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-how-heading">
        <div className="nhsuk-width-container nhsuk-main-wrapper">
          <h2 id="home-how-heading" className="nhsuk-heading-l">How it works</h2>
          <ProcessSteps steps={HOW_IT_WORKS} />
        </div>
      </section>

      <section aria-labelledby="home-pathways-heading" className="app-band">
        <div className="nhsuk-width-container nhsuk-main-wrapper">
          <div className="nhsuk-grid-row">
            <div className="nhsuk-grid-column-two-thirds">
              <h2 id="home-pathways-heading" className="nhsuk-heading-l">Conditions and pathways we currently support</h2>
              <p>
                Condition pathways with NICE Health Technology Guidance, verified supplier evidence and full local
                opportunity data.
              </p>
            </div>
          </div>
          {/* Clickable card markup from nhsuk-frontend card template, with next/link inside. */}
          <ul className="nhsuk-grid-row nhsuk-card-group">
            {PATHWAYS.map((p) => (
              <li key={p.href} className="nhsuk-grid-column-one-third nhsuk-card-group__item">
                <div className="nhsuk-card nhsuk-card--clickable">
                  <div className="nhsuk-card__content">
                    <h3 className="nhsuk-card__heading nhsuk-heading-m">
                      <Link className="nhsuk-card__link" href={p.href}>{p.title}</Link>
                    </h3>
                    <p className="nhsuk-body-s nhsuk-u-margin-bottom-0">{p.tags.join(', ')}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default HomeStorytelling
