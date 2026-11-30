'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import type { CaseStudy } from '@/lib/conceptHomeTypes'
import { ActionLink } from '@/components/nhsuk/ActionLink'

function ExternalOrInternalLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  const external = /^https?:\/\//.test(href)
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

/**
 * Reusable case study tile: NHS card with image (clickable when `href` is given).
 * When `href` is omitted the card renders static (used for non-interactive home previews).
 */
export function CaseStudyCard({ study, href }: { study: CaseStudy; href?: string }) {
  return (
    <div className={href ? 'nhsuk-card nhsuk-card--clickable' : 'nhsuk-card'}>
      <img className="nhsuk-card__img" src={study.image} alt={study.image_alt ?? ''} />
      <div className="nhsuk-card__content">
        <h3 className="nhsuk-card__heading nhsuk-heading-s">
          {href ? (
            <ExternalOrInternalLink href={href} className="nhsuk-card__link">
              {study.title}
            </ExternalOrInternalLink>
          ) : (
            study.title
          )}
        </h3>
        {study.description ? <p className="nhsuk-card__description">{study.description}</p> : null}
      </div>
    </div>
  )
}

/**
 * The NHS clickable card is an anchor. These home cards use that markup and do
 * not open a page.
 */
function CardLink({ children }: { children: ReactNode }) {
  return (
    <a
      className="nhsuk-card__link"
      href="#"
      onClick={(event) => {
        event.preventDefault()
      }}
    >
      {children}
    </a>
  )
}

/**
 * NHS clickable card with an image (card fixture "with image", clickable).
 * The short crop is E14, shared so the two cards are the same height.
 */
function ImageCaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="nhsuk-card nhsuk-card--clickable">
      <img
        className="nhsuk-card__img app-case-study__img"
        src={study.image}
        alt={study.image_alt ?? ''}
      />
      <div className="nhsuk-card__content">
        <h3 className="nhsuk-card__heading nhsuk-heading-m">
          <CardLink>{study.title}</CardLink>
        </h3>
        {study.description ? <p className="nhsuk-card__description">{study.description}</p> : null}
      </div>
    </div>
  )
}

/**
 * "Case studies" section for the public home — two image cards in an NHS card
 * group, each in a one-half column, with an action link underneath. A full-width band on the page grey,
 * holding an NHS width container, with a heading-l title and an intro.
 */
export function HomeCaseStudiesBand({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const featured = caseStudies.find((c) => c.id === 'featured-app') ?? caseStudies[0]
  const studies = [featured, ...caseStudies.filter((c) => c !== featured)].slice(0, 2)
  return (
    <section aria-labelledby="case-studies-heading">
      <div className="nhsuk-width-container nhsuk-main-wrapper">
        <div className="nhsuk-grid-row">
          <div className="nhsuk-grid-column-two-thirds">
            <h2 id="case-studies-heading" className="nhsuk-heading-l">
              Case studies
            </h2>
            <p>
              Real-world examples of how NHS systems are commissioning and scaling digital therapeutics.
            </p>
          </div>
        </div>
        <ul className="nhsuk-grid-row nhsuk-card-group">
          {studies.map((study) => (
            <li className="nhsuk-grid-column-one-half nhsuk-card-group__item" key={study.id}>
              <ImageCaseStudyCard study={study} />
            </li>
          ))}
        </ul>
        <ActionLink
          text="See all case studies"
          onClick={(event) => {
            event.preventDefault()
          }}
        />
      </div>
    </section>
  )
}
