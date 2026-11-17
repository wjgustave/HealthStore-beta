import Link from 'next/link'

/** Express-interest card, used on the Get commissioning support page and below the product overview. */
export default function PdpExpressInterestCallout({ slug }: { slug: string }) {
  return (
    <div className="nhsuk-card">
      <div className="nhsuk-card__content">
        <h2 className="nhsuk-card__heading nhsuk-heading-m">Want to find out more?</h2>
        <p className="nhsuk-card__description">
          The NHS HealthStore can assess fit, build a business case, and support your local procurement route.
        </p>
        <Link href={`/apps/${slug}/express-interest`} className="nhsuk-button nhsuk-button--brand nhsuk-u-margin-bottom-0">
          Get commissioning support
        </Link>
      </div>
    </div>
  )
}
