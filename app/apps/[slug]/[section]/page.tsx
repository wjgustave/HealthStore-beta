import { notFound } from 'next/navigation'
import { getAllAppsUnfiltered, getAppBySlug } from '@/lib/data'
import { getPdpPageModel, type PdpSearchParams } from '@/lib/pdpPageModel'
import { buildPdpSectionLinks, getPdpSection } from '@/lib/pdpOnThisPage'
import { PDP_PAGE_IDS, pdpLocalValueCondition } from '@/lib/pdpSections'
import { getProductNarrative, resolveProductNarrative } from '@/lib/content/productNarratives'
import { isMarketPreview } from '@/lib/marketPreview'
import PdpSectionPage from '@/components/product/PdpSectionPage'

type Params = { slug: string; section: string }

/** The first page lives at /apps/[slug], so it is not a section segment. */
const FIRST_PAGE_ID = 'how-it-helps'

/** Only products with a curated narrative have section pages. */
export async function generateStaticParams() {
  return getAllAppsUnfiltered()
    .filter((a) => getProductNarrative(a.slug) != null)
    .flatMap((a) =>
      PDP_PAGE_IDS.filter((section) => section !== FIRST_PAGE_ID).map((section) => ({ slug: a.slug, section })),
    )
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug, section } = await params
  const app = getAppBySlug(slug)
  if (!app || getProductNarrative(slug) == null || section === FIRST_PAGE_ID) return { title: 'Not found' }

  const links = buildPdpSectionLinks({
    app,
    narrative: resolveProductNarrative(slug, app),
    showNarrativeSpine: true,
    showLocalValue: !isMarketPreview(app) && pdpLocalValueCondition(app) != null,
    hasLinkedFunding: !isMarketPreview(app) && (app.linked_funding_ids ?? app.funding_ids ?? []).length > 0,
  })
  const match = getPdpSection(links, section)
  return { title: match ? `${match.label} — ${app.app_name} — NHS HealthStore` : 'Not found' }
}

/** A product page after the first (see components/product/PdpSectionPage.tsx). */
export default async function AppSectionPage({
  params,
  searchParams,
}: {
  params: Promise<Params>
  searchParams: Promise<PdpSearchParams>
}) {
  const { slug, section } = await params
  const model = await getPdpPageModel(slug, await searchParams)
  if (!model) notFound()

  const current = getPdpSection(model.sections, section)
  if (!current || current.id === FIRST_PAGE_ID) notFound()

  return <PdpSectionPage model={model} current={current} />
}
