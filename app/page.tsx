import { Button } from '@/components/nhsuk/Button'
import {
  getDashboardContent,
  getHomeNews,
  getHomeCampaigns,
  getHomeCaseStudies,
} from '@/lib/data'
import HomePublicContent from '@/components/home/HomePublicContent'

export default async function HomePage() {
  const dash = getDashboardContent()
  const news = getHomeNews()
  const campaigns = getHomeCampaigns()
  const caseStudies = getHomeCaseStudies()

  return (
    <div>
      {/* Markup from nhsuk-frontend 10.7.2 components/hero/template.njk with two content columns. */}
      <section className="nhsuk-hero nhsuk-hero--border nhsuk-u-margin-bottom-7">
        <div className="nhsuk-width-container">
          <div className="nhsuk-grid-row">
            <div className="nhsuk-grid-column-two-thirds">
              <div className="nhsuk-hero__content">
                <h1 className="nhsuk-heading-xl nhsuk-hero__heading">{dash.hero.headline}</h1>
                <p className="nhsuk-body-l">{dash.hero.subheadline}</p>
                <Button href="/about" variant="reverse" text="About the NHS HealthStore" />
              </div>
            </div>
            <div className="nhsuk-grid-column-one-third">
              <div className="nhsuk-hero__content">
                <figure className="nhsuk-image nhsuk-image--no-border nhsuk-image--no-background nhsuk-u-width-full">
                  <img
                    className="nhsuk-image__img"
                    src="/images/home-hero-illustration-v4.png"
                    alt="Person using a health app at home with their dog"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomePublicContent
        dash={dash}
        news={news}
        campaigns={campaigns}
        caseStudies={caseStudies}
      />
    </div>
  )
}
