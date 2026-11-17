import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { getAllAppsUnfiltered, getAppBySlug } from '@/lib/data'
import { getPdpPageModel, pdpSectionPath, type PdpSearchParams } from '@/lib/pdpPageModel'
import PdpFrame from '@/components/product/PdpFrame'
import PdpExpressInterestCallout from '@/components/product/PdpExpressInterestCallout'
import PdpOverviewSummary from '@/components/product/PdpOverviewSummary'
import { PdpCommissioningSnapshot } from '@/components/PdpCommissioningSnapshot'
import { overviewParagraphs, usesSummaryOverview } from '@/lib/pdpSummary'
import { MaturityBadge, SupervisionBadge, ConditionTag, AlertBox } from '@/components/Badges'
import { Tag } from '@/components/nhsuk/Tag'
import { CompareToggleButton } from '@/components/CompareToggleButton'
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
 * Product overview — hero, alerts and commissioning snapshot. The narrative
 * sections each live on their own page under /apps/[slug]/[section] and are
 * reached from the side nav (see app/apps/[slug]/[section]/page.tsx).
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

  const { app, narrative, commissioningCards, hasNhsExperience, hasPdpAlerts, heroProposition, showNarrativeSpine, sections } = model
  const marketPreview = isMarketPreview(app)
  // Summary-style overview (Luscii only for now): no action buttons or snapshot;
  // one short block per section page instead of the plain-English overview.
  const summaryOverview = usesSummaryOverview(app.slug) && showNarrativeSpine
  // Plain-English overview paragraphs from content/apps/{slug}.json (optional).
  const overview = summaryOverview ? [] : overviewParagraphs(app)

  return (
    <PdpFrame
      model={model}
      breadcrumb={[
        { label: 'Product catalogue', href: '/catalogue' },
        { label: 'Digital therapeutics', href: '/catalogue/digital-therapeutics' },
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
        <span className="nhsuk-caption-xl nhsuk-caption--bottom">{app.supplier_name}</span>
        <p className="nhsuk-u-margin-bottom-4">
          {(app.condition_tags ?? []).map((t: string) => (
            <span key={t}>
              <ConditionTag tag={t} />{' '}
            </span>
          ))}
          {app.supervision_model ? <><SupervisionBadge model={app.supervision_model} />{' '}</> : null}
          {app.maturity_level ? <><MaturityBadge level={app.maturity_level} hideEstablished />{' '}</> : null}
          {app.content_confidence && app.content_confidence !== 'Confirmed' && (
            <Tag
              text={app.content_confidence}
              colour={app.content_confidence === 'Supplier-reported' ? 'blue' : 'orange'}
            />
          )}
        </p>
        <p>{heroProposition}</p>
        {!summaryOverview && (
          <div className="nhsuk-button-group nhsuk-u-margin-top-5 nhsuk-u-margin-bottom-4">
            {!marketPreview && (
              <Link
                href={`/apps/${app.slug}/express-interest`}
                className="nhsuk-button nhsuk-button--brand"
                data-module="nhsuk-button"
                draggable={false}
              >
                Get commissioning support
              </Link>
            )}
            <CompareToggleButton appId={app.id} />
          </div>
        )}
      </PdpShareRegion>

      {hasPdpAlerts ? (
        <PdpShareRegion shareKey="alerts" label="Alerts and notices" excludeFromShareUi className="nhsuk-u-margin-bottom-6">
          {app.clinical_safety_alert && <AlertBox type="danger" headingLevel={2}><strong>Clinical safety: </strong>{app.clinical_safety_alert}</AlertBox>}
          {app.dtac_status === 'required_not_confirmed' && <AlertBox type="danger" headingLevel={2}><strong>DTAC not confirmed: </strong>{app.dtac_note}</AlertBox>}
        </PdpShareRegion>
      ) : null}

      {summaryOverview ? (
        <PdpOverviewSummary app={app} narrative={narrative} sections={sections} />
      ) : marketPreview ? null : (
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

      {!showNarrativeSpine && (
        <PdpShareRegion shareKey="express-interest" label="Express interest callout" excludeFromShareUi>
          <PdpExpressInterestCallout slug={app.slug} />
        </PdpShareRegion>
      )}
    </PdpFrame>
  )
}
