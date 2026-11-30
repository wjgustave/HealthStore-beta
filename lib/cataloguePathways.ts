import type { App } from '@/lib/data'
import { isMarketPreview } from '@/lib/marketPreview'

/**
 * One page in the product catalogue for each condition or pathway, at `/catalogue/{slug}`.
 * A pathway gets its page once at least one of its products is available to commission;
 * until then it appears in the catalogue's "Coming soon" list.
 */
export type CataloguePathway = {
  slug: string
  label: string
  /** Condition tags (`content/conditions/conditions.json` ids) whose products belong on this page. */
  conditionIds: readonly string[]
  intro: string
}

export const CATALOGUE_PATHWAYS: readonly CataloguePathway[] = [
  {
    slug: 'copd-and-pulmonary-rehab',
    label: 'COPD and pulmonary rehab',
    conditionIds: ['copd', 'pulmonary_rehab'],
    intro:
      'Digital therapeutics for chronic obstructive pulmonary disease (COPD): self-management, exacerbation prevention and pulmonary rehabilitation.',
  },
  {
    slug: 'insomnia',
    label: 'Insomnia',
    conditionIds: ['insomnia'],
    intro: 'Digital cognitive behavioural therapy for insomnia and sleep disorders.',
  },
  {
    slug: 'weight-management',
    label: 'Weight management',
    conditionIds: ['weight_management'],
    intro: 'Digital multidisciplinary weight-management services, including tier 2 and tier 3 pathways.',
  },
  {
    slug: 'msk-and-osteoarthritis',
    label: 'MSK / Osteoarthritis',
    conditionIds: ['msk'],
    intro: 'Digital self-management and rehabilitation for hip and knee osteoarthritis.',
  },
  {
    slug: 'eating-disorders',
    label: 'Eating disorders',
    conditionIds: ['eating_disorders'],
    intro: 'Digital self-help for bulimia nervosa and related eating disorders.',
  },
  {
    slug: 'cardiac-rehabilitation',
    label: 'Cardiac rehabilitation',
    conditionIds: ['cardiac_rehab'],
    intro:
      'Digital therapeutics that support cardiac rehabilitation for heart failure, recovery after a heart attack and recovery after heart surgery.',
  },
]

export function pathwayHref(slug: string): string {
  return `/catalogue/${slug}`
}

export function getPathway(slug: string): CataloguePathway | undefined {
  return CATALOGUE_PATHWAYS.find((p) => p.slug === slug)
}

export function appMatchesPathway(app: App, pathway: CataloguePathway): boolean {
  return (app.condition_tags ?? []).some((t: string) => pathway.conditionIds.includes(t))
}

/** Every product on the pathway, including ones not available to commission, sorted by name. */
export function appsForPathway(pathway: CataloguePathway, apps: App[]): App[] {
  return apps
    .filter((a) => appMatchesPathway(a, pathway))
    .sort((a, b) => a.app_name.localeCompare(b.app_name))
}

/** Products on the pathway that are available to commission. */
export function commissionableCount(pathway: CataloguePathway, apps: App[]): number {
  return apps.filter((a) => !isMarketPreview(a) && appMatchesPathway(a, pathway)).length
}

export function hasPathwayPage(pathway: CataloguePathway, apps: App[]): boolean {
  return commissionableCount(pathway, apps) > 0
}

/** The pathway page a product sits under: its first condition tag that has a page. */
export function pathwayForApp(app: App, apps: App[]): CataloguePathway | undefined {
  for (const tag of app.condition_tags ?? []) {
    const pathway = CATALOGUE_PATHWAYS.find((p) => p.conditionIds.includes(tag))
    if (pathway && hasPathwayPage(pathway, apps)) return pathway
  }
  return undefined
}

/** Breadcrumb items above a product: Product catalogue, then the product's pathway page when it has one. */
export function catalogueTrailForApp(app: App, apps: App[]): { label: string; href: string }[] {
  const pathway = pathwayForApp(app, apps)
  return [
    { label: 'Product catalogue', href: '/catalogue' },
    ...(pathway ? [{ label: pathway.label, href: pathwayHref(pathway.slug) }] : []),
  ]
}
