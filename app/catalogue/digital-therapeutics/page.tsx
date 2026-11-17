import { getAllApps } from '@/lib/data'
import { parseBrowseConditionParam } from '@/lib/catalogueSearch'
import CatalogueClient from '../../apps/CatalogueClient'

export const metadata = { title: 'Digital therapeutics — NHS HealthStore' }

export default async function DigitalTherapeuticsPage({
  searchParams,
}: {
  searchParams: Promise<{ condition?: string }>
}) {
  const { condition } = await searchParams
  const apps = getAllApps()
  return <CatalogueClient apps={apps} initialCondition={parseBrowseConditionParam(condition)} />
}
