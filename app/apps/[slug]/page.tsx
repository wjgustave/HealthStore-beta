import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { getAllApps, getAllAppsUnfiltered, getAppBySlug } from '@/lib/data'
import { catalogueTrailForApp } from '@/lib/cataloguePathways'
import { getPdpPageModel, pdpSectionPath, type PdpSearchParams } from '@/lib/pdpPageModel'
import PdpFrame from '@/components/product/PdpFrame'
import PdpSectionPage from '@/components/product/PdpSectionPage'
import PdpExpressInterestCallout from '@/components/product/PdpExpressInterestCallout'
import { PdpCommissioningSnapshot } from '@/components/PdpCommissioningSnapshot'
import { overviewParagraphs } from '@/lib/pdpSummary'
import { ConditionSupervisionLine, MaturityBadge, AlertBox } from '@/components/Badges'
import { SuppliedByLine } from '@/components/product/SuppliedByLine'
import { Tag } from '@/components/nhsuk/Tag'
import { CompareCheckbox } from '@/components/CompareCheckbox'
import { isMarketPreview } from '@/lib/marketPreview'
import { PdpShareRegion } from '@/components/PdpSharePrintContext'

export async function generateStaticParams() {
  return getAllAppsUnfiltered().map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const app = getAppBySlug(slug)
  return { title: app ? `${app.app_name} — NHS HealthStore` : 'Not found' }
}

/**
 * A product's address. A product with section pages shows its first page here,
 * named after the product (see components/product/PdpSectionPage.tsx). A
 * product without section pages shows the overview: hero, alerts and
 * commissioning snapshot.
 */
export default async function AppPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<PdpSearchParams>
}) {
  const { slug } = await params
  const model = await getPdpPageModel(slug, await searchParams)
  if (!model) notFound()

  const firstPage = model.sections.find((s) => s.id === 'how-it-helps')
  if (firstPage) return <PdpSectionPage model={model} current={firstPage} />

  const { app, commissioningCards, hasNhsExperience, hasPdpAlerts, heroProposition } = model
  const marketPreview = isMarketPreview(app)
  // Plain-English overview paragraphs from content/apps/{slug}.json (optional).
  const overview = overviewParagraphs(app)

  return (
    <PdpFrame
      model={model}
      breadcrumb={[
        ...catalogueTrailForApp(app, getAllApps()),
        { label: app.app_name },
      ]}
    >
      <PdpShareRegion
        shareKey="hero"
        label="DTx app summary"
        description="Supplier, proposition, and actions."
        className="nhsuk-u-margin-bottom-4"
      >
        {app.logo_path && (
          <Image
            src={app.logo_path}
            alt=""
            width={48}
            height={48}
            className="nhsuk-u-display-block nhsuk-u-margin-bottom-3"
          />
        )}
        <h1 className="nhsuk-heading-xl">{app.app_name}</h1>
        <ConditionSupervisionLine tags={app.condition_tags} model={app.supervision_model} />
        <SuppliedByLine app={app} />
        {app.maturity_level && !app.hide_maturity_tag ? <MaturityBadge level={app.maturity_level} hideEstablished /> : null}
        {app.maturity_level && app.content_confidence && app.content_confidence !== 'Confirmed' ? ' ' : null}
        {app.content_confidence && app.content_confidence !== 'Confirmed' ? (
          <Tag
            text={app.content_confidence}
            colour={app.content_confidence === 'Supplier-reported' ? 'blue' : 'orange'}
          />
        ) : null}
        <p>{heroProposition}</p>
        <div className="nhsuk-u-margin-top-5">
          {!marketPreview && (
            <Link
              href={`/apps/${app.slug}/express-interest`}
              className="nhsuk-button nhsuk-button--brand nhsuk-u-margin-bottom-4"
              data-module="nhsuk-button"
              draggable={false}
            >
              Get commissioning support
            </Link>
          )}
          <CompareCheckbox appId={app.id} appName={app.app_name} />
        </div>
      </PdpShareRegion>

      {hasPdpAlerts ? (
        <PdpShareRegion shareKey="alerts" label="Alerts and notices" excludeFromShareUi className="nhsuk-u-margin-bottom-6">
          {app.clinical_safety_alert && <AlertBox type="danger" headingLevel={2}><strong>Clinical safety: </strong>{app.clinical_safety_alert}</AlertBox>}
          {app.dtac_status === 'required_not_confirmed' && <AlertBox type="danger" headingLevel={2}><strong>DTAC not confirmed: </strong>{app.dtac_note}</AlertBox>}
        </PdpShareRegion>
      ) : null}

      {marketPreview ? null : (
        <PdpShareRegion
          shareKey="commissioning-snapshot"
          label="Commissioning snapshot"
          description="Governance, pricing model, integration, and where it's live."
          className="nhsuk-u-margin-bottom-6"
        >
          <PdpCommissioningSnapshot
            cards={commissioningCards}
            whereLiveApp={app}
            whereLiveHref={hasNhsExperience ? pdpSectionPath(app.slug, 'peer-and-patient-experience') : undefined}
          />
        </PdpShareRegion>
      )}

      {overview.length > 0 && (
        <PdpShareRegion
          shareKey="overview"
          label={`Overview of ${app.app_name}`}
          description="Plain-English summary for buyers and commissioners."
          className="nhsuk-u-margin-bottom-8"
        >
          <section aria-labelledby="pdp-overview-heading">
            <h2 id="pdp-overview-heading" className="nhsuk-heading-l">
              Overview of {app.app_name}
            </h2>
            {overview.map((paragraph, i) => (
              <p key={i} className={i < overview.length - 1 ? undefined : 'nhsuk-u-margin-bottom-0'}>
                {paragraph}
              </p>
            ))}
          </section>
        </PdpShareRegion>
      )}

      <PdpShareRegion shareKey="express-interest" label="Express interest callout" excludeFromShareUi>
        <PdpExpressInterestCallout slug={app.slug} />
      </PdpShareRegion>
    </PdpFrame>
  )
}
