import Fuse, { type IFuseOptions } from 'fuse.js'
import type { App } from '@/lib/data'
import { getAllConditions } from '@/lib/data'

export type CatalogueSearchRecord = {
  id: string
  app_name: string
  supplier_name: string
  conditionText: string
}

const conditionMeta = () =>
  Object.fromEntries(
    getAllConditions().map(c => [
      c.id,
      { label: (c as { label: string }).label, description: (c as { description?: string }).description ?? '' },
    ]),
  )

export function appsToSearchRecords(apps: App[]): CatalogueSearchRecord[] {
  const meta = conditionMeta()
  return apps.map((app: App) => ({
    id: app.id,
    app_name: app.app_name ?? '',
    supplier_name: app.supplier_name ?? '',
    conditionText: (app.condition_tags ?? [])
      .map((t: string) => {
        const m = meta[t]
        return m ? `${m.label} ${m.description}` : t
      })
      .join(' '),
  }))
}

const fuseOptions: IFuseOptions<CatalogueSearchRecord> = {
  keys: ['app_name', 'supplier_name', 'conditionText'],
  threshold: 0.38,
  ignoreLocation: true,
}

export function createCatalogueFuseForApps(apps: App[]) {
  return new Fuse(appsToSearchRecords(apps), fuseOptions)
}

export function filterAppsBySearchQuery(apps: App[], q: string): App[] {
  const t = q.trim()
  if (!t) return apps
  const fuse = createCatalogueFuseForApps(apps)
  const ids = new Set(fuse.search(t).map(r => r.item.id))
  return apps.filter((a: App) => ids.has(a.id))
}
