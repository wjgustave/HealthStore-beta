import { FILL_CLASS, toneFromColor } from './tones'

export type HorizontalBarRow = {
  label: string
  value: number
  displayValue?: string
  /** NHS colour name, for example "var(--nhs-green)"; mapped to an app- tone class. */
  color?: string
}

/**
 * Horizontal bars as HTML, so labels and values stay real text. Recorded
 * exception: no NHS or GOV.UK chart component. Label, track and value stack
 * below tablet. With row text the tracks are aria-hidden because the text
 * carries the figures; without it the track has role="img" and the aria-label.
 */
export default function HorizontalBarChart({
  rows,
  maxValue,
  compareRows,
  compareLabel = 'Comparator',
  primaryLabel = 'NHS HealthStore route',
  ariaLabel,
  showRowText = true,
}: {
  rows: HorizontalBarRow[]
  maxValue?: number
  compareRows?: HorizontalBarRow[]
  compareLabel?: string
  primaryLabel?: string
  ariaLabel: string
  /** When false, only the tracks render — use when a title and figure already sit around the bar. */
  showRowText?: boolean
}) {
  const max = maxValue ?? Math.max(...rows.map((r) => r.value), ...(compareRows?.map((r) => r.value) ?? [0]), 1)

  return (
    <div className="app-chart">
      {rows.map((row, i) => {
        const compare = compareRows?.[i]
        const widthPct = max > 0 ? Math.min(100, (row.value / max) * 100) : 0
        const comparePct = compare && max > 0 ? Math.min(100, (compare.value / max) * 100) : 0
        const valueText = row.displayValue ?? `${row.value}%`
        return (
          <div key={row.label}>
            <div className={showRowText ? 'app-chart__row' : 'app-chart__row app-chart__row--track-only'}>
              {showRowText ? <span className="app-chart__label">{row.label}</span> : null}
              <div
                className="app-chart__track"
                {...(showRowText ? { 'aria-hidden': true } : { role: 'img', 'aria-label': ariaLabel })}
              >
                <div
                  className={`app-chart__bar ${FILL_CLASS[toneFromColor(row.color, 'blue')]}`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
              {showRowText ? <span className="app-chart__value">{valueText}</span> : null}
            </div>
            {compare ? (
              <div className="app-chart__row">
                <span className="app-chart__label">{compare.label}</span>
                <div className="app-chart__track" aria-hidden="true">
                  <div
                    className={`app-chart__bar ${FILL_CLASS[toneFromColor(compare.color, 'aqua-green')]}`}
                    style={{ width: `${comparePct}%` }}
                  />
                </div>
                <span className="app-chart__value">{compare.displayValue ?? `${compare.value}%`}</span>
              </div>
            ) : null}
          </div>
        )
      })}
      {compareRows ? (
        <ul className="app-chart__legend">
          <li>
            <span className="app-chart__swatch app-chart__fill--blue" aria-hidden="true" />
            {primaryLabel}
          </li>
          <li>
            <span className="app-chart__swatch app-chart__fill--aqua-green" aria-hidden="true" />
            {compareLabel}
          </li>
        </ul>
      ) : null}
    </div>
  )
}
