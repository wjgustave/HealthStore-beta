import { ChartTable } from './ChartTable'

export type BeforeAfterVariant = 'paired' | 'cut' | 'delta' | 'tiles'

export type BeforeAfterImpactProps = {
  variant: BeforeAfterVariant
  title: string
  todayLabel: string
  todayValue: number
  withLabel: string
  withValue: number
  delta: number
  deltaLabel: string
  /** Table heading for the difference column. */
  deltaColumnLabel?: string
}

function fmt(n: number): string {
  return n.toLocaleString()
}

function DeltaTagline({ delta, deltaLabel }: { delta: number; deltaLabel: string }) {
  return (
    <p className="nhsuk-body nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-3">
      ≈ {fmt(delta)} {deltaLabel}
    </p>
  )
}

function Row({ label, value, pct, tone }: { label: string; value: number; pct: number; tone: 'today' | 'with' }) {
  return (
    <div className="app-chart__row">
      <span className="app-chart__label">{label}</span>
      <div className="app-chart__track" aria-hidden="true">
        <div
          className={tone === 'with' ? 'app-chart__bar app-chart__fill--blue' : 'app-chart__bar app-chart__fill--grey'}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="app-chart__value">{fmt(value)}</span>
    </div>
  )
}

type VariantProps = Omit<BeforeAfterImpactProps, 'variant' | 'title' | 'deltaColumnLabel'>

/** A — Paired horizontal bars: today (grey) against with the product (NHS blue). */
function PairedBars({ todayLabel, todayValue, withLabel, withValue, delta, deltaLabel }: VariantProps) {
  const max = Math.max(todayValue, withValue, 1)
  return (
    <div className="app-chart">
      <Row label={todayLabel} value={todayValue} pct={(todayValue / max) * 100} tone="today" />
      <Row label={withLabel} value={withValue} pct={(withValue / max) * 100} tone="with" />
      <DeltaTagline delta={delta} deltaLabel={deltaLabel} />
    </div>
  )
}

/** B — Single baseline track with the reduction cut highlighted. */
function CutBar({ todayValue, withLabel, withValue, delta, deltaLabel }: VariantProps) {
  const remainingPct = todayValue > 0 ? (withValue / todayValue) * 100 : 0
  const cutPct = todayValue > 0 ? (delta / todayValue) * 100 : 0
  return (
    <div className="app-chart">
      <div className="app-chart__meta">
        <span>
          Today <strong>{fmt(todayValue)}</strong>
        </span>
        <span>
          {withLabel} <strong>{fmt(withValue)}</strong>
        </span>
      </div>
      <div className="app-chart__track" aria-hidden="true">
        <div className="app-chart__bar app-chart__fill--blue" style={{ width: `${remainingPct}%` }} />
        <div className="app-chart__bar app-chart__bar--avoided" style={{ width: `${cutPct}%` }} />
      </div>
      <ul className="app-chart__legend">
        <li>
          <span className="app-chart__swatch app-chart__fill--blue" aria-hidden="true" />
          Remaining
        </li>
        <li>
          <span className="app-chart__swatch app-chart__swatch--avoided" aria-hidden="true" />
          Avoided
        </li>
      </ul>
      <DeltaTagline delta={delta} deltaLabel={deltaLabel} />
    </div>
  )
}

/** C — Delta-first figure with a compact comparison. */
function DeltaFirst({ todayLabel, todayValue, withLabel, withValue, delta, deltaLabel }: VariantProps) {
  const max = Math.max(todayValue, withValue, 1)
  return (
    <div className="app-chart">
      <p className="app-chart__hero-value">≈ {fmt(delta)}</p>
      <p className="nhsuk-body">{deltaLabel}</p>
      <Row label={todayLabel} value={todayValue} pct={(todayValue / max) * 100} tone="today" />
      <Row label={withLabel} value={withValue} pct={(withValue / max) * 100} tone="with" />
    </div>
  )
}

/** D — Side-by-side volume tiles with a connector. */
function VolumeTiles({ todayLabel, todayValue, withLabel, withValue, delta, deltaLabel }: VariantProps) {
  return (
    <div className="app-chart">
      <div className="app-chart__tiles">
        <div className="app-chart__tile">
          <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-1">{todayLabel}</p>
          <p className="nhsuk-heading-m nhsuk-u-margin-bottom-0">{fmt(todayValue)}</p>
        </div>
        <span className="app-chart__connector" aria-hidden="true">
          →
        </span>
        <div className="app-chart__tile app-chart__tile--with">
          <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-1">{withLabel}</p>
          <p className="nhsuk-heading-m nhsuk-u-margin-bottom-0">{fmt(withValue)}</p>
        </div>
      </div>
      <DeltaTagline delta={delta} deltaLabel={deltaLabel} />
    </div>
  )
}

/**
 * Before/after impact chart. Recorded exception: no NHS or GOV.UK chart component.
 * Rendered in NHS card markup. The bars are aria-hidden: the figures are in the
 * visible text and in the table inside Details.
 */
export default function BeforeAfterImpact(props: BeforeAfterImpactProps) {
  const { variant, title, deltaColumnLabel = 'Avoided', ...rest } = props
  return (
    <div className="nhsuk-card">
      <div className="nhsuk-card__content">
        <h3 className="nhsuk-card__heading nhsuk-heading-s">{title}</h3>
        {variant === 'paired' && <PairedBars {...rest} />}
        {variant === 'cut' && <CutBar {...rest} />}
        {variant === 'delta' && <DeltaFirst {...rest} />}
        {variant === 'tiles' && <VolumeTiles {...rest} />}
        <ChartTable
          caption={title}
          head={[
            { text: rest.todayLabel, numeric: true },
            { text: rest.withLabel, numeric: true },
            { text: deltaColumnLabel, numeric: true },
          ]}
          rows={[[{ text: fmt(rest.todayValue) }, { text: fmt(rest.withValue) }, { text: fmt(rest.delta) }]]}
        />
      </div>
    </div>
  )
}
