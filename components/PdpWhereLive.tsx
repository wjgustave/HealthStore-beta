import { getWhereLiveSummary, type WhereLiveApp } from '@/lib/whereLiveSummary'

export type { WhereLiveApp }

export function hasWhereLiveSummary(app: WhereLiveApp) {
  const { sitesText, siteCount } = getWhereLiveSummary(app)
  return siteCount != null || !!sitesText
}

/**
 * Callout card in the commissioning snapshot — "Live NHSE sites". A clickable
 * NHS card linking to the NHS experience section when `href` is provided;
 * otherwise a plain card. Summary comes from the deployment register.
 */
export function PdpWhereLiveSegment({ app, href }: { app: WhereLiveApp; href?: string }) {
  const { sitesText, siteCount } = getWhereLiveSummary(app)

  if (siteCount == null && !sitesText) return null

  return (
    <div className={`nhsuk-card${href ? ' nhsuk-card--clickable' : ''}`}>
      <div className="nhsuk-card__content">
        <h2 className="nhsuk-card__heading nhsuk-heading-s">
          {href ? (
            <a className="nhsuk-card__link" href={href}>
              Live NHSE sites
            </a>
          ) : (
            'Live NHSE sites'
          )}
        </h2>
        <p className="nhsuk-u-font-size-22 nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-0">
          {siteCount ?? sitesText}
        </p>
      </div>
    </div>
  )
}
