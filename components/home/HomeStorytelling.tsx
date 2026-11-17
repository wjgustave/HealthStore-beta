import { Fragment } from 'react'
import Link from 'next/link'
import { ActionLink } from '@/components/nhsuk/ActionLink'
import { Card } from '@/components/nhsuk/Card'
import { Images } from '@/components/nhsuk/Images'
import { Tag } from '@/components/nhsuk/Tag'
import { ProcessSteps } from '@/components/storytelling'

const WHAT_WE_DO = [
  {
    title: 'Assurance support',
    body: 'We centrally hold supplier assurance evidence — completed DTAC, accessibility audit, security certifications and more - which are reviewed and monitored for expiry. We make assurance easier and faster by providing access to source documents in your workspace once verified for your local assurance purposes.',
  },
  {
    title: 'Opportunity identification',
    body: 'We learn of the local, unmet needs from published population data — QOF registers, secondary care activity and waiting lists — helping you address priority unmet needs.',
  },
  {
    title: 'Procurement and commercial support',
    body: 'We provide Buyer Packs and commercial route notes, and standard terms and pricing transparency reduces procurement lead time from months to weeks.',
  },
  {
    title: 'Deployment and implementation',
    body: 'Each product comes with an implementation manual that guides the integration process and offers supplier support.',
  },
  {
    title: 'Performance and benefit tracking',
    body: 'Once live, your workspace shows coverage, activation, retention and outcomes, benchmarked against peer deployments and categorised using an evidential basis.',
  },
  {
    title: 'Ongoing support to improve',
    body: 'Underperforming deployments are brought to your attention with actionable recommendations so that invitation, registration, and engagement continue to improve.',
  },
]

const HOW_IT_WORKS = [
  {
    title: 'Discover the keys to success',
    description: (
      <>
        <p>Eligible cohorts, coverage gaps, admission volumes and modelled impact ranges — all sourced and dated.</p>
        <ActionLink href="#" text="Deployment toolkit" />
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
  { href: '/catalogue/digital-therapeutics?condition=copd', title: 'COPD and pulmonary rehab', detail: 'Remote monitoring and self-management', tags: ['NICE HTG736', 'NICE HTG718'] },
  { href: '/catalogue/digital-therapeutics?condition=cardiac_rehab', title: 'Cardiac rehabilitation', detail: 'Digital post-event rehab programme', tags: ['NICE HTG761'] },
]

/**
 * Storytelling intro for the public home (what we do / how it works / pathways).
 * Each section is a full-width band (white `app-band`, or the page grey) holding an NHS width
 * container. Inside: `.nhsuk-heading-l` titles, intros in a two-thirds column,
 * `.nhsuk-card-group` one-third card columns and a numbered list.
 */
export function HomeStorytelling() {
  return (
    <>
      <section aria-labelledby="home-what-heading" className="app-band">
        <div className="nhsuk-width-container nhsuk-main-wrapper">
          <div className="nhsuk-grid-row">
            <div className="nhsuk-grid-column-two-thirds">
              <h2 id="home-what-heading" className="nhsuk-heading-l">What the NHS HealthStore addresses</h2>
              <p>
                It reduces the burden on local teams by bringing supplier evidence, NICE recommendations and commercial
                support together in one place. Commissioners retain all commissioning, clinical safety, assurance and
                deployment accountability.
              </p>
            </div>
          </div>
          <ul className="nhsuk-grid-row nhsuk-card-group">
            {WHAT_WE_DO.map((item) => (
              <li key={item.title} className="nhsuk-grid-column-one-third nhsuk-card-group__item">
                <Card heading={{ text: item.title, size: 'm' }} description={item.body} headingLevel={3} />
              </li>
            ))}
          </ul>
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
          {/* Clickable card markup from nhsuk-frontend card template, with next/link and tags inside. */}
          <ul className="nhsuk-grid-row nhsuk-card-group">
            {PATHWAYS.map((p) => (
              <li key={p.href} className="nhsuk-grid-column-one-third nhsuk-card-group__item">
                <div className="nhsuk-card nhsuk-card--clickable">
                  <div className="nhsuk-card__content">
                    <h3 className="nhsuk-card__heading nhsuk-heading-m">
                      <Link className="nhsuk-card__link" href={p.href}>{p.title}</Link>
                    </h3>
                    <p className="nhsuk-card__description">{p.detail}</p>
                    <p className="nhsuk-u-margin-bottom-0">
                      {p.tags.map((tag, i) => (
                        <Fragment key={tag}>
                          {i > 0 ? ' ' : null}
                          <Tag text={tag} colour="blue" />
                        </Fragment>
                      ))}
                    </p>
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
