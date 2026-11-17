import Link from 'next/link'

/** Reverse (white) CTA in the coloured express-interest callout (PDP). Links to the express-interest journey. */
export function ExpressInterestWhiteButton({ slug }: { slug: string }) {
  return (
    <Link
      href={`/apps/${slug}/express-interest`}
      className="nhsuk-button nhsuk-button--reverse"
      data-module="nhsuk-button"
      draggable={false}
    >
      Get commissioning support
    </Link>
  )
}
