import type { ReactNode } from 'react'
import Link from 'next/link'

/**
 * NHS clickable card. Markup from nhsuk-frontend 10.7.2 components/card/template.njk.
 *
 * - `compact` — primary card with a small heading and the chevron icon
 * - `primary` — primary card with heading, description and the chevron icon
 * - `secondary` — transparent, bottom-border only (resource library). Same
 *   pattern as Urgent / Mental health / Vaccination on
 *   https://www.nhs.uk/nhs-services/
 *
 * Whole-card hit target via `.nhsuk-card__link`.
 */

/** The `chevron-right-circle` icon the card template outputs for primary cards. */
export function ChevronRightCircleCompact({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? 'nhsuk-icon nhsuk-icon--chevron-right-circle'}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      focusable="false"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-.3 5.8a1 1 0 1 0-1.5 1.4l2.9 2.8-2.9 2.8a1 1 0 0 0 1.5 1.4l3.5-3.5c.4-.4.4-1 0-1.4Z" />
    </svg>
  )
}

function CardLink({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:\/\//.test(href)
  if (external) {
    return (
      <a href={href} className="nhsuk-card__link">
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className="nhsuk-card__link">
      {children}
    </Link>
  )
}

export function ClickableChevronCard({
  href,
  title,
  description,
  headingLevel = 3,
  variant = 'compact',
  className,
}: {
  href: string
  title: string
  /** Shown under the title on primary / secondary variants. */
  description?: string
  /** Semantic heading level for the card title. Default h3. */
  headingLevel?: 2 | 3 | 4
  /**
   * `compact` — title + chevron only.
   * `primary` — NHS primary card with description + chevron.
   * `secondary` — transparent, bottom-border only (nhs.uk/nhs-services).
   */
  variant?: 'compact' | 'primary' | 'secondary'
  className?: string
}) {
  const HeadingTag = (`h${headingLevel}` as 'h2' | 'h3' | 'h4')
  const variantClass = variant === 'secondary' ? 'nhsuk-card--secondary' : 'nhsuk-card--primary'
  const headingSize = variant === 'compact' ? 'nhsuk-heading-s' : 'nhsuk-heading-m'
  const showDescription = variant !== 'compact' && description

  return (
    <div className={['nhsuk-card', 'nhsuk-card--clickable', variantClass, className].filter(Boolean).join(' ')}>
      <div className="nhsuk-card__content">
        <HeadingTag className={`nhsuk-card__heading ${headingSize}`}>
          <CardLink href={href}>{title}</CardLink>
        </HeadingTag>
        {showDescription ? <p className="nhsuk-card__description">{description}</p> : null}
        {variant === 'secondary' ? null : <ChevronRightCircleCompact />}
      </div>
    </div>
  )
}
