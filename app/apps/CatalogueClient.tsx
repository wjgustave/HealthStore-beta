'use client'
import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { getConditionAreas, supervisionLabels, type App } from '@/lib/data'
import { MaturityBadge, SupervisionBadge, ConditionTag } from '@/components/Badges'
import { CompareToggleButton } from '@/components/CompareToggleButton'
import { Button } from '@/components/nhsuk/Button'
import { Checkboxes } from '@/components/nhsuk/Checkboxes'
import { Details } from '@/components/nhsuk/Details'
import { InsetText } from '@/components/nhsuk/InsetText'
import { Radios } from '@/components/nhsuk/Radios'
import { Tag } from '@/components/nhsuk/Tag'
import { buildBrowseSearchParams, parseBrowseConditionParam } from '@/lib/catalogueSearch'
import { PageBreadcrumb } from '@/components/PageBreadcrumb'
import { getProductNarrative } from '@/lib/content/productNarratives'
import { catalogueSummary } from '@/lib/pdpSummary'
import { isMarketPreview } from '@/lib/marketPreview'

const supervisionOptions = Object.entries(supervisionLabels).map(([id, label]) => ({ id, label }))

const conditionAreas = getConditionAreas()
const conditionOptions = [
  { id: 'all', label: 'All conditions' },
  ...conditionAreas
    .filter(c => c.id !== 'pulmonary_rehab')
    .map(c => ({
      id: c.id,
      label: c.id === 'copd' ? 'COPD and pulmonary rehab' : c.label,
    })),
]
function ProductCard({ app }: { app: App }) {
  const narrative = getProductNarrative(app.slug)
  const cardDescription = catalogueSummary(app, narrative)
  return (
    <li key={app.id}>
      <article className="nhsuk-card" aria-labelledby={`app-card-${app.id}`}>
        <div className="nhsuk-card__content">
          <div className="flex items-start gap-3">
            {app.logo_path && (
              <Image src={app.logo_path} alt="" width={40} height={40} className="flex-shrink-0" />
            )}
            <div className="min-w-0 flex-1">
              <h3 id={`app-card-${app.id}`} className="nhsuk-card__heading nhsuk-heading-m nhsuk-u-margin-bottom-1">
                <Link className="nhsuk-card__link" href={`/apps/${app.slug}`}>{app.app_name}</Link>
              </h3>
              <p className="nhsuk-body-s" style={{ color: 'var(--text-secondary)' }}>{app.supplier_name}</p>
            </div>
            {app.nhse_125k_eligible && app.slug !== 'clinitouch' && (
              <Tag text="NHSE £125k" colour="green" />
            )}
          </div>

          <p className="nhsuk-card__description nhsuk-body-m" style={{ color: 'var(--text-secondary)' }}>
            {cardDescription}
          </p>

          <div className="flex flex-wrap gap-1 nhsuk-u-margin-bottom-4">
            {app.condition_tags.map((t: string) => (
              <ConditionTag key={t} tag={t} />
            ))}
            <SupervisionBadge model={app.supervision_model} />
            {app.maturity_level ? <MaturityBadge level={app.maturity_level} hideEstablished /> : null}
            {isMarketPreview(app) && <Tag text="Not available to commission" colour="grey" />}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={`/apps/${app.slug}`}
              className="nhsuk-button nhsuk-button--brand nhsuk-u-margin-bottom-0"
            >
              View product details
            </Link>
            <CompareToggleButton appId={app.id} solid />
          </div>
        </div>
      </article>
    </li>
  )
}

function appMatchesCondition(app: App, conditionId: string): boolean {
  if (conditionId === 'all') return true
  if (conditionId === 'copd') {
    return app.condition_tags.includes('copd') || app.condition_tags.includes('pulmonary_rehab')
  }
  return app.condition_tags.includes(conditionId)
}

export default function CatalogueClient({ apps }: { apps: App[] }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const filterPanelId = useId()

  /** Applied filters — drive the result list. */
  const [condition, setCondition] = useState('all')
  const [supervision, setSupervision] = useState<string[]>([])

  /**
   * Draft filters — edited inside the panel. Applied only when the user clicks
   * Apply, matching GOV.UK's filter-panel submit interaction.
   */
  const [draftCondition, setDraftCondition] = useState('all')
  const [draftSupervision, setDraftSupervision] = useState<string[]>([])

  /** Narrow screens keep the filter form inside a closed Details until it is opened. */
  const [wide, setWide] = useState(false)

  const liveRegion = useRef<HTMLDivElement>(null)
  const filterPanel = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const apply = () => setWide(window.innerWidth >= 641)
    apply()
    window.addEventListener('resize', apply)
    return () => window.removeEventListener('resize', apply)
  }, [])

  const replaceBrowseUrl = useCallback(
    (nextCondition: string) => {
      const suffix = buildBrowseSearchParams(nextCondition, '')
      router.replace(`/catalogue/digital-therapeutics${suffix}`, { scroll: false })
    },
    [router],
  )

  useEffect(() => {
    const c = parseBrowseConditionParam(searchParams.get('condition'))
    setCondition(c)
    setDraftCondition(c)
  }, [searchParams])

  const toggleDraftSupervision = (id: string) => {
    setDraftSupervision(prev => (prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]))
  }

  const applyFilters = (e?: FormEvent) => {
    e?.preventDefault()
    setCondition(draftCondition)
    setSupervision(draftSupervision)
    replaceBrowseUrl(draftCondition)
    if (!wide) filterPanel.current?.removeAttribute('open')
  }

  const clearAllFilters = () => {
    setSupervision([])
    setDraftSupervision([])
    setCondition('all')
    setDraftCondition('all')
    router.replace('/catalogue/digital-therapeutics', { scroll: false })
  }

  const activeFilters: { label: string; clear: () => void }[] = []
  if (condition !== 'all') {
    activeFilters.push({
      label: conditionOptions.find(o => o.id === condition)!.label,
      clear: () => {
        setCondition('all')
        setDraftCondition('all')
        replaceBrowseUrl('all')
      },
    })
  }
  for (const s of supervision) {
    activeFilters.push({
      label: supervisionLabels[s] ?? s,
      clear: () => {
        const next = supervision.filter(id => id !== s)
        setSupervision(next)
        setDraftSupervision(next)
      },
    })
  }

  const catalogueApps = useMemo(
    () => apps.filter((app) => !isMarketPreview(app)),
    [apps],
  )

  const filteredSorted = useMemo(() => {
    return catalogueApps
      .filter((app: App) => {
        if (supervision.length > 0 && !supervision.includes(app.supervision_model)) return false
        if (condition !== 'all' && !appMatchesCondition(app, condition)) return false
        return true
      })
      .sort((a, b) => a.app_name.localeCompare(b.app_name))
  }, [catalogueApps, supervision, condition])

  const resultCount = filteredSorted.length
  const resultText = `${resultCount.toLocaleString()} ${resultCount === 1 ? 'result' : 'results'}`
  const resultSummary = `Showing ${resultCount} of ${catalogueApps.length} apps`

  return (
    <>
      <PageBreadcrumb
        items={[
          { label: 'Product catalogue', href: '/catalogue' },
          { label: 'Digital therapeutics' },
        ]}
      />

        <h1 className="nhsuk-heading-xl">Digital therapeutics</h1>

        {/* NHS layout: filters in a one-third column, results in a two-thirds column. */}
        <div className="nhsuk-grid-row">
          <div className="nhsuk-grid-column-one-third">
            {/*
              Filter panel. On small screens it collapses behind a "Filter" toggle
              (GOV.UK finder interaction); from tablet the toggle is hidden and the
              panel is always open in the sidebar. Form controls are nhsuk-radios /
              nhsuk-checkboxes; sections use the NHS Details disclosure.
            */}
            <details className="nhsuk-details" id={filterPanelId} open={wide || undefined} ref={filterPanel}>
              <summary className="nhsuk-details__summary" hidden={wide || undefined}>
                <span className="nhsuk-details__summary-text">Filter</span>
              </summary>
              <div className="nhsuk-details__text" id={`${filterPanelId}-content`}>
                <form onSubmit={applyFilters}>
                  <Details summary="Condition">
                    <Radios
                      small
                      name="filter-condition"
                      id="filter-condition"
                      fieldset={{ legend: { text: 'Condition', classes: 'nhsuk-u-visually-hidden' } }}
                      items={conditionOptions.map((option) => ({
                        id: `filter-condition-${option.id}`,
                        value: option.id,
                        text: option.label,
                        checked: draftCondition === option.id,
                      }))}
                      onChange={setDraftCondition}
                    />
                  </Details>
                  <Details summary="Supervision model">
                    <Checkboxes
                      small
                      name="filter-supervision"
                      id="filter-supervision"
                      fieldset={{ legend: { text: 'Supervision model', classes: 'nhsuk-u-visually-hidden' } }}
                      items={supervisionOptions.map((option) => ({
                        id: `filter-supervision-${option.id}`,
                        value: option.id,
                        text: option.label,
                        checked: draftSupervision.includes(option.id),
                      }))}
                      onChange={(value) => toggleDraftSupervision(value)}
                    />
                  </Details>
                  <Button variant="brand" type="submit" text="Apply filters" />
                  {draftCondition !== 'all' || draftSupervision.length > 0 ? (
                    <Button variant="secondary" type="button" text="Clear filters" onClick={clearAllFilters} />
                  ) : null}
                </form>
              </div>
            </details>
          </div>

          <div className="nhsuk-grid-column-two-thirds">
            <p className="nhsuk-body-m" id={`${filterPanelId}-count`}>
              <strong>{resultText}</strong>
            </p>

            {activeFilters.length > 0 && (
              <ul className="nhsuk-list">
                {activeFilters.map((f, i) => (
                  <li key={`${i}-${f.label}`}>
                    <button type="button" className="nhsuk-link" onClick={f.clear}>
                      {`Remove filter: ${f.label}`}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div ref={liveRegion} aria-live="polite" aria-atomic="true" className="sr-only">
              {resultSummary}
            </div>

            {filteredSorted.length === 0 ? (
              <InsetText text="No apps match your filters. Try adjusting your filter criteria." />
            ) : (
              <ul className="nhsuk-list">
                {filteredSorted.map((app) => (
                  <ProductCard key={app.id} app={app} />
                ))}
              </ul>
            )}
          </div>
        </div>
    </>
  )

}
