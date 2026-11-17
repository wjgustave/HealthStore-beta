import type { ReactNode } from 'react'
import { computeIllustrativeWorth, formatGbp } from '@/lib/pdpWorth'

// Markup from nhsuk-frontend 10.7.2 components/summary-list/template.njk.

/**
 * One figure as a summary list row: label as the key, the figure and its note
 * as the value. Render it inside PdpTileRow.
 */
export function Tile({ value, label, sub }: { value: string; label: string; sub?: string }) {
  return (
    <div className="nhsuk-summary-list__row">
      <dt className="nhsuk-summary-list__key">{label}</dt>
      <dd className="nhsuk-summary-list__value">
        <p className="nhsuk-u-font-weight-bold">{value}</p>
        {sub ? <p className="nhsuk-body-s nhsuk-u-secondary-text-colour">{sub}</p> : null}
      </dd>
    </div>
  )
}

/** The summary list that holds a set of Tile rows. */
export function PdpTileRow({ children }: { children: ReactNode }) {
  return <dl className="nhsuk-summary-list">{children}</dl>
}

/** The three "What it could be worth" figures: capacity, cash and net position. */
export default function PdpWorthTiles() {
  const { capacity, cash, netLow, netHigh } = computeIllustrativeWorth()
  return (
    <PdpTileRow>
      <Tile value={formatGbp(capacity)} label="Capacity released / yr" sub="Freed acute beds & clinician time" />
      <Tile value={formatGbp(cash)} label="Cash-releasing / yr" sub="~40% of capacity converted to elective" />
      <Tile
        value={`${formatGbp(netLow)} to ${formatGbp(netHigh)}`}
        label="Net position / yr*"
        sub="*across the indicative price band"
      />
    </PdpTileRow>
  )
}
