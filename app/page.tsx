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
    <main id="maincontent">
      {/* Markup from nhsuk-frontend 10.7.2 components/hero/template.njk.
          From the desktop breakpoint the text is two-thirds and the illustration
          one-third, lined up with the bottom of the button (E12). */}
      <section className="nhsuk-hero">
        <div className="nhsuk-width-container">
          <div className="nhsuk-hero__content app-hero">
            <h1 className="nhsuk-heading-xl nhsuk-hero__heading app-hero__heading">{dash.hero.headline}</h1>
            <p className="nhsuk-body-l app-hero__lede">{dash.hero.subheadline}</p>
            <div className="app-hero__action">
              <Button href="/about" variant="reverse" text="About the NHS HealthStore" />
            </div>
            <figure className="nhsuk-image nhsuk-image--no-border nhsuk-image--no-background app-hero__figure">
              <img
                className="nhsuk-image__img"
                src="/images/home-hero-illustration-v4.png"
                alt="Person using a health app at home with their dog"
              />
            </figure>
          </div>
        </div>
      </section>

      <HomePublicContent
        dash={dash}
        news={news}
        campaigns={campaigns}
        caseStudies={caseStudies}
      />
    </main>
  )
}
