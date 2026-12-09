'use client'
import { useEffect, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import type { App } from '@/lib/data'
import { useCompareBasket } from '@/components/CompareBasketProvider'
import {
  formatConditionLabels,
  sharedConditionTags,
} from '@/lib/compareConditions'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import CompareNarrativeTables from '@/components/compare/CompareNarrativeTables'
import { Page } from '@/components/app/Page'

type Props = { allApps: App[] }

export default function CompareClient({ allApps }: Props) {
  const searchParams = useSearchParams()
  const { ids: selectedIds, remove, clear, setFromUrlIds } = useCompareBasket()

  const idsParam = searchParams?.get('ids') ?? ''
  useEffect(() => {
    if (!idsParam) return
    const urlIds = idsParam.split(',').map((s) => s.trim()).filter(Boolean)
    if (urlIds.length > 0) setFromUrlIds(urlIds)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsParam])

  const selected = selectedIds.map((id) => allApps.find((a) => a.id === id)).filter(Boolean) as App[]

  const sharedTags = useMemo(() => sharedConditionTags(selected), [selected])

  return (
    <Page beforeContent={<PageBreadcrumb items={[{ label: 'Comparison tool' }]} />}>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
        <h1 className="nhsuk-heading-xl">Comparison tool</h1>
        <p className="nhsuk-body-l">
          Select up to three digital therapeutics from the same condition area in the catalogue, then choose ‘add to compare’. The NHS HealthStore compares your selection side by side — what each product is, the evidence behind it, assurance, what it takes to work locally, NHS experience, and cost.
        </p>
        </div>
      </div>

      <h2 className="nhsuk-heading-s">
        Compared condition{sharedTags.length > 1 ? 's' : ''}: {sharedTags.length > 0 ? formatConditionLabels(sharedTags) : 'None'}
      </h2>
      {selected.length > 0 ? (
        <button type="button" className="nhsuk-button nhsuk-button--secondary" onClick={() => clear()}>
          Clear all
        </button>
      ) : null}

      {selected.length === 0 ? (
        <div className="nhsuk-grid-row">
          <div className="nhsuk-grid-column-two-thirds">
          <p>
            No products selected for the comparison tool. Browse the catalogue and add products to compare them side by side.
          </p>
          <p>
            <Link className="nhsuk-link" href="/catalogue">
              Go to product catalogue
            </Link>
          </p>
          </div>
        </div>
      ) : (
        <CompareNarrativeTables selected={selected} onRemove={remove} />
      )}
    </Page>
  )
}
