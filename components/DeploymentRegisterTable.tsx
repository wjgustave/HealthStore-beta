'use client'

import { statusMeta, type DeploymentRow } from '@/lib/deploymentRegister'
import { Tag } from '@/components/nhsuk/Tag'

type StatusColour = 'green' | 'blue' | 'purple' | 'red' | 'orange' | 'grey'

function statusColour(status: string | undefined): StatusColour {
  const key = (status ?? 'unknown').toLowerCase()
  if (key === 'live') return 'green'
  if (key === 'pilot') return 'blue'
  if (key === 'research') return 'purple'
  if (key === 'historic') return 'red'
  if (key === 'undocumented') return 'orange'
  return 'grey'
}

function dash(v?: string) {
  return v && v.trim() ? v : '—'
}

/** Shorten common care-setting labels for the NHS experience table. */
function formatCareSetting(v?: string) {
  if (!v?.trim()) return '—'
  return v
    .replace(/\bSecondary care\b/gi, 'Secondary')
    .replace(/\bPrimary care\b/gi, 'Primary')
}

/**
 * "Where it's live" deployment register — official NHS responsive Table, which
 * stacks each row with its column headings on small screens.
 * See docs/PDP_WHERE_ITS_LIVE_REDESIGN.md.
 */
export function DeploymentRegisterTable({ rows }: { rows: DeploymentRow[] }) {
  if (rows.length === 0) {
    return (
      <p>
        No named NHS deployments are recorded for this product in catalogue sources.
      </p>
    )
  }

  return (
    <table className="nhsuk-table nhsuk-table--responsive" role="table">
      <caption className="nhsuk-table__caption nhsuk-u-visually-hidden">
        Where this product is deployed across NHS England, by site, ICB, care setting and status.
      </caption>
      <thead className="nhsuk-table__head" role="rowgroup">
        <tr className="nhsuk-table__row" role="row">
          <th scope="col" className="nhsuk-table__header" role="columnheader">Site / service</th>
          <th scope="col" className="nhsuk-table__header" role="columnheader">ICB / place</th>
          <th scope="col" className="nhsuk-table__header" role="columnheader">Care setting</th>
          <th scope="col" className="nhsuk-table__header nhsuk-u-text-align-right" role="columnheader">Status</th>
        </tr>
      </thead>
      <tbody className="nhsuk-table__body">
        {rows.map((r, i) => (
          <tr key={i} className="nhsuk-table__row" role="row">
            <td className="nhsuk-table__cell" role="cell">
              <span className="nhsuk-table__heading" aria-hidden="true">Site / service </span>
              <span>
                {r.site}
                {r.condition ? (
                  <>
                    <br />
                    {r.condition}
                  </>
                ) : null}
              </span>
            </td>
            <td className="nhsuk-table__cell" role="cell">
              <span className="nhsuk-table__heading" aria-hidden="true">ICB / place </span>
              <span>
                {dash(r.icb)}
                {r.location ? (
                  <>
                    <br />
                    {r.location}
                  </>
                ) : null}
              </span>
            </td>
            <td className="nhsuk-table__cell" role="cell">
              <span className="nhsuk-table__heading" aria-hidden="true">Care setting </span>
              {formatCareSetting(r.care_setting)}
            </td>
            <td className="nhsuk-table__cell nhsuk-u-text-align-right" role="cell">
              <span className="nhsuk-table__heading" aria-hidden="true">Status </span>
              <span>
                <Tag colour={statusColour(r.status)} text={statusMeta(r.status).label} />
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
