import BeforeAfterImpact from '@/components/exceptions/charts/BeforeAfterImpact'
import type { MycopdMetricImpact } from '@/lib/localData/mycopdImpact'

/**
 * myCOPD projected-impact charts — reduction-cut (B) treatment, one NHS card
 * per metric, each with its table inside Details.
 */
export default function MycopdImpactCharts({
  eligibleLabel,
  gp,
  readmit,
}: {
  eligibleLabel: string
  gp: MycopdMetricImpact
  readmit: MycopdMetricImpact
}) {
  return (
    <div>
      <p className="nhsuk-body nhsuk-u-secondary-text-colour">
        Based on {eligibleLabel} eligible patients enrolled with a 75% uptake.
      </p>
      <BeforeAfterImpact
        variant="cut"
        title={gp.title}
        todayLabel={gp.todayLabel}
        todayValue={gp.todayValue}
        withLabel={gp.withLabel}
        withValue={gp.withValue}
        delta={gp.delta}
        deltaLabel={gp.deltaLabel}
      />
      <BeforeAfterImpact
        variant="cut"
        title={readmit.title}
        todayLabel={readmit.todayLabel}
        todayValue={readmit.todayValue}
        withLabel={readmit.withLabel}
        withValue={readmit.withValue}
        delta={readmit.delta}
        deltaLabel={readmit.deltaLabel}
      />
    </div>
  )
}
