'use client'

import Link from 'next/link'
import type { App } from '@/lib/data'
import { CHECK_WITH_SUPPLIER } from '@/lib/data'
import { Tag } from '@/components/nhsuk/Tag'
import {
  COMPARE_TABLE_SECTIONS,
  type CompareCell,
  type CompareTableSectionDef,
} from '@/lib/compareNarrativeContent'

/**
 * Comparison tables. Each section is an NHS table inside the scrolling region
 * from the 10.7.2 table template. Row labels are header cells. Product names
 * are visually hidden column headers, and shown again in the Name row.
 */

function CellContent({ cell }: { cell: CompareCell }) {
  if (cell.kind === 'tag') {
    return <Tag text={cell.label} colour={cell.colour} />
  }
  if (cell.kind === 'status_detail') {
    if (!cell.detail) {
      return <span className="nhsuk-u-secondary-text-colour">{cell.status}</span>
    }
    return <>{cell.detail}</>
  }
  if (cell.kind === 'link') {
    return (
      <Link href={cell.href} className="nhsuk-link">
        {cell.label}
      </Link>
    )
  }
  if (cell.missing) {
    return <span className="nhsuk-u-secondary-text-colour">{cell.text}</span>
  }
  if (cell.text.includes('\n')) {
    return (
      <>
        {cell.text.split('\n').map((line, i) => (
          <span key={i}>
            {i > 0 ? <br /> : null}
            {line}
          </span>
        ))}
      </>
    )
  }
  return <>{cell.text}</>
}

function ProductColumnHeader({ app, onRemove }: { app: App; onRemove?: (id: string) => void }) {
  return (
    <>
      <span className="nhsuk-u-font-weight-bold">{app.app_name}</span>
      {onRemove ? (
        <div>
          <button
            type="button"
            onClick={() => onRemove(app.id)}
            className="nhsuk-button nhsuk-button--secondary nhsuk-button--small"
            aria-label={`Remove ${app.app_name} from the comparison`}
          >
            Remove
          </button>
        </div>
      ) : null}
    </>
  )
}

function CompareProductStrip({
  apps,
  onRemove,
}: {
  apps: App[]
  onRemove?: (id: string) => void
}) {
  return (
    <div className="nhsuk-scroll" data-module="nhsuk-scroll">
      <div className="nhsuk-scroll__content" role="region" aria-labelledby="compare-product-details-caption">
        <table className="nhsuk-table" id="compare-product-details">
          <caption className="nhsuk-table__caption nhsuk-table__caption--m" id="compare-product-details-caption">
            Product details
          </caption>
          <thead className="nhsuk-table__head">
            <tr className="nhsuk-table__row">
              <th scope="col" className="nhsuk-table__header">
                <span className="nhsuk-u-visually-hidden">Comparison dimension</span>
              </th>
              {apps.map((app) => (
                <th key={app.id} scope="col" className="nhsuk-table__header">
                  <span className="nhsuk-u-visually-hidden">{app.app_name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="nhsuk-table__body">
            <tr className="nhsuk-table__row">
              <th scope="row" className="nhsuk-table__header">
                Name
              </th>
              {apps.map((app) => (
                <td key={app.id} className="nhsuk-table__cell">
                  <ProductColumnHeader app={app} onRemove={onRemove} />
                </td>
              ))}
            </tr>
            <tr className="nhsuk-table__row">
              <th scope="row" className="nhsuk-table__header">
                Supplier
              </th>
              {apps.map((app) => {
                const supplier = typeof app.supplier_name === 'string' ? app.supplier_name.trim() : ''
                return (
                  <td key={app.id} className="nhsuk-table__cell">
                    {supplier ? supplier : <span className="nhsuk-u-secondary-text-colour">{CHECK_WITH_SUPPLIER}</span>}
                  </td>
                )
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

function CompareSectionTable({
  section,
  apps,
}: {
  section: CompareTableSectionDef
  apps: App[]
}) {
  const captionId = `compare-${section.id}-caption`
  return (
    <div className="nhsuk-scroll" data-module="nhsuk-scroll">
      <div className="nhsuk-scroll__content" role="region" aria-labelledby={captionId}>
        <table className="nhsuk-table" id={`compare-${section.id}`}>
          <caption className="nhsuk-table__caption nhsuk-table__caption--m" id={captionId}>
            {section.caption}
          </caption>
          <thead className="nhsuk-table__head">
            <tr className="nhsuk-table__row">
              <th scope="col" className="nhsuk-table__header">
                <span className="nhsuk-u-visually-hidden">Comparison dimension</span>
              </th>
              {apps.map((app) => (
                <th key={app.id} scope="col" className="nhsuk-table__header">
                  <span className="nhsuk-u-visually-hidden">{app.app_name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="nhsuk-table__body">
            {section.rows.map((row) => (
              <tr key={row.key} className="nhsuk-table__row">
                <th scope="row" className="nhsuk-table__header">
                  {row.label}
                </th>
                {apps.map((app) => (
                  <td key={app.id} className="nhsuk-table__cell">
                    <CellContent cell={row.getCell(app)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function CompareNarrativeTables({
  selected,
  onRemove,
}: {
  selected: App[]
  onRemove?: (id: string) => void
}) {
  return (
    <div>
      <CompareProductStrip apps={selected} onRemove={onRemove} />
      {COMPARE_TABLE_SECTIONS.map((section) => (
        <CompareSectionTable key={section.id} section={section} apps={selected} />
      ))}
    </div>
  )
}
