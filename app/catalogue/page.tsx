import { getAllApps } from '@/lib/data'
import { CATALOGUE_PATHWAYS, commissionableCount } from '@/lib/cataloguePathways'
import AppsDiscoveryClient from '../apps/AppsDiscoveryClient'

export const metadata = {
  title: 'Product catalogue — NHS HealthStore',
  description: 'Browse clinically assured digital therapeutics in the NHS HealthStore catalogue.',
}

export default function CataloguePage() {
  const apps = getAllApps()
  const pathways = CATALOGUE_PATHWAYS.map((p) => ({
    slug: p.slug,
    label: p.label,
    count: commissionableCount(p, apps),
  }))
  return <AppsDiscoveryClient pathways={pathways} />
}
