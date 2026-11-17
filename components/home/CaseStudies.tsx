import type { ReactNode } from 'react'
import Link from 'next/link'
import type { CaseStudy } from '@/lib/conceptHomeTypes'
import { Tag } from '@/components/nhsuk/Tag'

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
 * Large, prominent case study card used for the featured app on the home band.
 * Static (no link) — home case studies are non-interactive in the prototype.
 */
function FeaturedCaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="nhsuk-card">
      <img className="nhsuk-card__img" src={study.image} alt={study.image_alt ?? ''} />
      <div className="nhsuk-card__content">
        <p className="nhsuk-u-margin-bottom-2">
          <Tag text="Featured" colour="blue" />
        </p>
        <h3 className="nhsuk-card__heading nhsuk-heading-m">{study.title}</h3>
        {study.description ? <p className="nhsuk-card__description">{study.description}</p> : null}
      </div>
    </div>
  )
}

/** Compact, static case study card. Home case studies are non-interactive. */
function CompactCaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="nhsuk-card">
      <div className="nhsuk-card__content">
        <h3 className="nhsuk-card__heading nhsuk-heading-s">{study.title}</h3>
      </div>
    </div>
  )
}

/**
 * "Case studies" section for the public home — featured card in a two-thirds
 * column, compact previews in the one-third column. A full-width band on the page grey,
 * holding an NHS width container, with a heading-l title and an intro.
 */
export function HomeCaseStudiesBand({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const featured = caseStudies.find((c) => c.id === 'featured-app') ?? caseStudies[0]
  const others = caseStudies.filter((c) => c !== featured).slice(0, 3)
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
            <p>
              <Link href="/resources">See all case studies</Link>
            </p>
          </div>
        </div>
        <div className="nhsuk-grid-row">
          <div className="nhsuk-grid-column-two-thirds">
            <FeaturedCaseStudyCard study={featured} />
          </div>
          <div className="nhsuk-grid-column-one-third">
            {others.map((study) => (
              <CompactCaseStudyCard key={study.id} study={study} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
