import type { ReactNode } from 'react'
import { Details } from '@/components/nhsuk/Details'

export type ChartTableCell = { text: string; numeric?: boolean }

// Markup from nhsuk-frontend 10.7.2 components/tables/template.njk with
// responsive: true, so rows stack on small screens instead of scrolling.
// Shown inside the official Details component as the chart's text equivalent.
export function ChartTable({
  summary = 'View as table',
  caption,
  head,
  rows,
  firstCellIsHeader = false,
  children,
}: {
  summary?: string
  caption: string
  head: ChartTableCell[]
  rows: ChartTableCell[][]
  firstCellIsHeader?: boolean
  children?: ReactNode
}) {
  return (
    <Details summary={summary}>
      <table className="nhsuk-table nhsuk-table--responsive" role="table">
        <caption className="nhsuk-table__caption nhsuk-table__caption--s">{caption}</caption>
        <thead className="nhsuk-table__head" role="rowgroup">
          <tr className="nhsuk-table__row" role="row">
            {head.map((cell, index) => (
              <th
                key={index}
                className={cell.numeric ? 'nhsuk-table__header nhsuk-table__header--numeric' : 'nhsuk-table__header'}
                scope="col"
                role="columnheader"
              >
                {cell.text}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="nhsuk-table__body">
          {rows.map((row, rowIndex) => (
            <tr className="nhsuk-table__row" role="row" key={rowIndex}>
              {row.map((cell, cellIndex) => {
                const numeric = cell.numeric ?? head[cellIndex]?.numeric
                const heading = head[cellIndex]?.text ? (
                  <span className="nhsuk-table__heading" aria-hidden="true">
                    {head[cellIndex].text}{' '}
                  </span>
                ) : null
                if (firstCellIsHeader && cellIndex === 0) {
                  return (
                    <th
                      key={cellIndex}
                      className={numeric ? 'nhsuk-table__header nhsuk-table__header--numeric' : 'nhsuk-table__header'}
                      scope="row"
                      role="rowheader"
                    >
                      {heading}
                      {cell.text}
                    </th>
                  )
                }
                return (
                  <td
                    key={cellIndex}
                    className={numeric ? 'nhsuk-table__cell nhsuk-table__cell--numeric' : 'nhsuk-table__cell'}
                    role="cell"
                  >
                    {heading}
                    {cell.text}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {children}
    </Details>
  )
}
