import { getAllApps, type App } from '@/lib/data'
import { catalogueTrailForApp } from '@/lib/cataloguePathways'
import type { ProductNarrative } from '@/lib/content/productModel'
import type { CommissionerContext } from '@/lib/context/types'
import { pdpBasePath, type PdpPageModel } from '@/lib/pdpPageModel'
import type { PdpSectionLink } from '@/lib/pdpOnThisPage'
import type { PdpPageId, PdpSectionId } from '@/lib/pdpSections'
import { isMarketPreview } from '@/lib/marketPreview'
import PdpFrame from '@/components/product/PdpFrame'
import { PdpShareRegion } from '@/components/PdpSharePrintContext'
import { PdpSectionHeadingProvider } from '@/components/PdpSection'
import { ConditionSupervisionLine } from '@/components/Badges'
import { SuppliedByLine } from '@/components/product/SuppliedByLine'
import { Pagination } from '@/components/nhsuk/Pagination'
import { NotificationBanner } from '@/components/nhsuk/NotificationBanner'
import PdpProblem from '@/components/product/PdpProblem'
import PdpHowItHelps from '@/components/product/PdpHowItHelps'
import PdpLocalValue from '@/components/product/PdpLocalValue'
import PdpFundingLevers from '@/components/product/PdpFundingLevers'
import PdpAssurancePassport from '@/components/product/PdpAssurancePassport'
import PdpImplementation from '@/components/product/PdpImplementation'
import PdpInteroperability from '@/components/product/PdpInteroperability'
import PdpNhsExperience from '@/components/product/PdpNhsExperience'
import PdpPublicationsSection from '@/components/product/PdpPublicationsSection'
import PdpHowToBuy from '@/components/product/PdpHowToBuy'
import PdpGetInTouch from '@/components/product/PdpGetInTouch'
import PdpResources from '@/components/product/PdpResources'

/**
 * Pages made of a single section: that section's heading becomes the page H1.
 * Every other page gets a page-level H1 and its sections keep H2 headings.
 */
const SINGLE_SECTION_PAGES: Partial<Record<PdpPageId, PdpSectionId>> = {
  assurance: 'assurance',
  procurement: 'how-to-buy',
  'get-in-touch': 'get-in-touch',
  resources: 'resources',
}

/**
 * One product page, on a hybrid of the NHS mini-hub: the side nav lists the
 * pages, and previous and next links close each page.
 *
 * The first page (how-it-helps, at /apps/[slug]) is named after the product:
 * the H1 is the product name, then the condition and supervision line, then
 * "Supplied by" with the supplier name (linked to the supplier page) in bold
 * body text, then the product summary. Every other page has the page name as
 * its H1 and the product name as its caption.
 * [Provenance: NHS] service-manual.nhs.uk/design-system/components/pagination
 */
export default function PdpSectionPage({ model, current }: { model: PdpPageModel; current: PdpSectionLink }) {
  const { app, narrative, commissionerContext, linkedFundingIds, hasNhsExperience, heroProposition, sections } = model
  const isFirstPage = current.id === 'how-it-helps'
  const h1SectionId = SINGLE_SECTION_PAGES[current.id]
  const index = sections.findIndex((s) => s.id === current.id)
  const previous = sections[index - 1]
  const next = sections[index + 1]

  return (
    <PdpFrame
      model={model}
      breadcrumb={[
        ...catalogueTrailForApp(app, getAllApps()),
        ...(isFirstPage ? [] : [{ label: app.app_name, href: pdpBasePath(app.slug) }]),
        { label: current.label },
      ]}
    >
      {isFirstPage ? (
        <>
          {/* NHS: banner sits below breadcrumbs and before the H1. */}
          {narrative.regulatory_position?.assurance_banner_reason ? (
            <NotificationBanner text="This DTx currently has pending or out of date assurance criteria.">
              <p>{narrative.regulatory_position.assurance_banner_reason}</p>
            </NotificationBanner>
          ) : null}
          <PdpShareRegion
            shareKey="hero"
            label="Product summary"
            description="Supplier, conditions, supervision model and what the product is."
          >
            <h1 className="nhsuk-heading-xl">{app.app_name}</h1>
            <ConditionSupervisionLine tags={app.condition_tags} model={app.supervision_model} />
            <SuppliedByLine app={app} />
            {heroProposition ? <p>{heroProposition}</p> : null}
          </PdpShareRegion>
        </>
      ) : !h1SectionId ? (
        <>
          <h1 className="nhsuk-heading-xl">{current.label}</h1>
          <span className="nhsuk-caption-xl nhsuk-caption--bottom">{app.app_name}</span>
        </>
      ) : null}
      <PdpSectionHeadingProvider value={{ h1SectionId, pageTitle: current.label, caption: app.app_name }}>
        <PageContent
          id={current.id}
          app={app}
          narrative={narrative}
          context={commissionerContext}
          linkedFundingIds={linkedFundingIds}
          hasNhsExperience={hasNhsExperience}
        />
      </PdpSectionHeadingProvider>
      {previous || next ? (
        <Pagination
          previous={previous ? { label: previous.label, href: previous.href } : undefined}
          next={next ? { label: next.label, href: next.href } : undefined}
        />
      ) : null}
    </PdpFrame>
  )
}

function PageContent({
  id,
  app,
  narrative,
  context,
  linkedFundingIds,
  hasNhsExperience,
}: {
  id: PdpPageId
  app: App
  narrative: ProductNarrative
  context: CommissionerContext
  linkedFundingIds: string[]
  hasNhsExperience: boolean
}) {
  switch (id) {
    case 'how-it-helps':
      return (
        <>
          <PdpProblem app={app} narrative={narrative} />
          {!isMarketPreview(app) && <PdpHowItHelps app={app} narrative={narrative} />}
        </>
      )
    case 'local-impact-and-value':
      return <PdpLocalValue app={app} narrative={narrative} context={context} />
    case 'funding-levers':
      return <PdpFundingLevers narrative={narrative} fundingIds={linkedFundingIds} />
    case 'assurance':
      return <PdpAssurancePassport app={app} narrative={narrative} />
    case 'implementation':
      return (
        <>
          <PdpImplementation app={app} narrative={narrative} />
          <PdpInteroperability app={app} narrative={narrative} />
        </>
      )
    case 'peer-and-patient-experience':
      return (
        <>
          {hasNhsExperience && <PdpNhsExperience app={app} />}
          {!isMarketPreview(app) && <PdpPublicationsSection app={app} />}
        </>
      )
    case 'procurement':
      return <PdpHowToBuy app={app} narrative={narrative} />
    case 'get-in-touch':
      return <PdpGetInTouch slug={app.slug} />
    case 'resources':
      return <PdpResources app={app} />
  }
}
