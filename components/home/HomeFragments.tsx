import Link from 'next/link'
import type { HomeCampaignItem, HomeEvidenceSpotlight, HomeNewsItem } from '@/lib/homeContentTypes'

/** Minimal app shape for the home dataset band / dashboard variant props. */
export type HomeDashboardApp = {
  slug: string
  condition_tags?: string[]
  maturity_level?: string
  nice_guidance_refs?: { ref?: string }[]
}

export type HomeFundingPreview = {
  id: string
  title: string
  description: string
  status: string
  condition_tags?: string[]
}

export type HomeImpactExample = {
  app_slug: string
  metric: string
  unit: string
  detail: string
}

export type HomeDashSlice = {
  about_note: string
  featured_impact?: { examples: HomeImpactExample[] }
}

export type HomeFragmentsProps = {
  apps: HomeDashboardApp[]
  dash: HomeDashSlice
  conditions: { id: string; label: string; colour: string; count: number; icon: string }[]
  removedApps: { app_name: string; supplier_name: string; condition: string; removal_date: string; reason: string }[]
  openFunding: HomeFundingPreview[]
  news: HomeNewsItem[]
  evidence: HomeEvidenceSpotlight[]
  campaigns: HomeCampaignItem[]
}

/** Impact metrics as NHS clickable cards in a card group, one card per app. */
export function ImpactSection({ dash }: Pick<HomeFragmentsProps, 'dash'>) {
  const examples = dash.featured_impact?.examples ?? []
  return (
    <section aria-labelledby="impact-heading">
      <h2 id="impact-heading" className="nhsuk-heading-l">
        Real-world impact, not just theory
      </h2>
      <p className="nhsuk-u-reading-width">Key metrics from NHS deployments — caveats noted on each app page.</p>
      <ul className="nhsuk-grid-row nhsuk-card-group">
        {examples.map((ex) => (
          <li key={ex.app_slug} className="nhsuk-grid-column-one-quarter nhsuk-card-group__item">
            <div className="nhsuk-card nhsuk-card--clickable">
              <div className="nhsuk-card__content">
                <h3 className="nhsuk-card__heading nhsuk-heading-l nhsuk-u-margin-bottom-1">
                  <Link className="nhsuk-card__link" href={`/apps/${ex.app_slug}`}>
                    {ex.metric}
                  </Link>
                </h3>
                <p className="nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-1">{ex.unit}</p>
                <p className="nhsuk-card__description nhsuk-body-s">{ex.detail}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Inset text markup from nhsuk-frontend inset-text template, inside a labelled aside. */
export function PrototypeNoteSection({ dash }: Pick<HomeFragmentsProps, 'dash'>) {
  return (
    <aside aria-label="Prototype notice">
      <div className="nhsuk-inset-text">
        <span className="nhsuk-u-visually-hidden">Information: </span>
        <p>
          <strong>About this prototype: </strong>
          {dash.about_note}
        </p>
      </div>
    </aside>
  )
}
