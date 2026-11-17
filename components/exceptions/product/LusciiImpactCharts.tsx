import HorizontalBarChart from '@/components/exceptions/charts/HorizontalBarChart'
import { ChartTable } from '@/components/exceptions/charts/ChartTable'

type LusciiMetric = {
  title: string
  todayValue?: number
  low: number
  high: number
  deltaLabel: string
}

function LusciiMetricPanel({
  metric,
  maxValue,
  areaLabel,
}: {
  metric: LusciiMetric
  maxValue: number
  areaLabel: string
}) {
  const range = `${metric.low.toLocaleString()}–${metric.high.toLocaleString()}`
  const hasToday = metric.todayValue != null
  return (
    <div className="nhsuk-card">
      <div className="nhsuk-card__content">
        <h3 className="nhsuk-card__heading nhsuk-heading-s">{metric.title}</h3>
        {hasToday ? (
          <div className="app-chart__meta">
            <span>
              Today <strong>{metric.todayValue!.toLocaleString()}</strong>
            </span>
            <span>
              Avoided <strong>{range}</strong>
            </span>
          </div>
        ) : null}
        <HorizontalBarChart
          ariaLabel={`${metric.title} in ${areaLabel}: ${range} ${metric.deltaLabel}. ${
            hasToday ? `Today ${metric.todayValue!.toLocaleString()}.` : ''
          }`}
          maxValue={maxValue}
          showRowText={false}
          rows={[
            {
              label: 'Avoided per year',
              value: metric.high,
              displayValue: range,
            },
          ]}
        />
        <p className="nhsuk-body nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-3">
          ≈ {range} {metric.deltaLabel}
        </p>
        <ChartTable
          caption={metric.title}
          head={[
            ...(hasToday ? [{ text: 'Today', numeric: true }] : []),
            { text: 'Avoided per year', numeric: true },
          ]}
          rows={[[...(hasToday ? [{ text: metric.todayValue!.toLocaleString() }] : []), { text: range }]]}
        />
      </div>
    </div>
  )
}

/**
 * Luscii projected-impact charts — same card treatment as myCOPD, each with
 * its table inside Details.
 */
export default function LusciiImpactCharts({
  eligibleLabel,
  areaLabel,
  admLow,
  admHigh,
  aeLow,
  aeHigh,
  admToday,
  aeToday,
}: {
  eligibleLabel: string
  areaLabel: string
  admLow: number
  admHigh: number
  aeLow: number
  aeHigh: number
  admToday?: number
  aeToday?: number
}) {
  const maxValue = Math.max(admHigh, aeHigh, 1) * 1.25

  return (
    <div>
      <p className="nhsuk-body nhsuk-u-secondary-text-colour">
        Based on {eligibleLabel} eligible patients enrolled with a 75% uptake.
      </p>
      <LusciiMetricPanel
        areaLabel={areaLabel}
        maxValue={maxValue}
        metric={{
          title: 'Emergency admissions',
          todayValue: admToday,
          low: admLow,
          high: admHigh,
          deltaLabel: 'fewer emergency admissions per year',
        }}
      />
      <LusciiMetricPanel
        areaLabel={areaLabel}
        maxValue={maxValue}
        metric={{
          title: 'A&E attendances',
          todayValue: aeToday,
          low: aeLow,
          high: aeHigh,
          deltaLabel: 'fewer A&E attendances per year',
        }}
      />
    </div>
  )
}
