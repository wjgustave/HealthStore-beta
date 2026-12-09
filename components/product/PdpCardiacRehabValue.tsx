import type { App } from '@/lib/data'
import type { IcbReferenceData, ProductNarrative } from '@/lib/content/productModel'
import { pdpSectionTitle } from '@/lib/pdpSections'
import { productShortName } from '@/lib/productNames'
import {
  ACS_UPTAKE_AMBITION,
  computeCardiacRehabImpact,
  HF_UPTAKE_AMBITION,
  type CardiacRehabValueModel,
} from '@/lib/localData/cardiacRehabImpact'
import { formatGbp } from '@/lib/pdpWorth'
import { PdpSection } from '@/components/PdpSection'
import BeforeAfterImpact from '@/components/exceptions/charts/BeforeAfterImpact'
import { PdpTileRow, Tile } from '@/components/product/PdpWorthTiles'

const gbp = (n: number) => `£${Math.round(n).toLocaleString()}`
const pct = (n: number) => `${Math.round(n * 100)}%`

/**
 * Local impact and value for a cardiac rehabilitation product: more people starting
 * rehabilitation, costed with NICE's per-person figures. Renders the same two
 * sections as the COPD model (local-impact, local-value-worth).
 */
export default function PdpCardiacRehabValue({
  app,
  narrative,
  areaLabel,
  isExample,
  reference: ref,
}: {
  app: App
  narrative: ProductNarrative
  areaLabel: string
  isExample: boolean
  reference: IcbReferenceData
}) {
  const model = app.local_value_model as CardiacRehabValueModel
  const impact = computeCardiacRehabImpact(ref, model)
  const name = productShortName(app.app_name)
  const takeUp = model.take_up_among_non_starters
  const [implLow, implHigh] = model.implementation_gbp
  const place = isExample ? 'an average ICB' : areaLabel

  return (
    <>
      <PdpSection
        id="local-impact"
        shareKey="narrative-projected-impact"
        title={pdpSectionTitle('local-impact', {
          appName: app.app_name,
          areaLabel,
          isExample,
          patientCohortLabel: 'cardiac',
        })}
        description={`Projections are illustrative. They apply National Audit of Cardiac Rehabilitation uptake to ${place}, and assume ${name} is offered to eligible people who do not start rehabilitation today.`}
      >
        <BeforeAfterImpact
          variant="paired"
          title="People starting cardiac rehabilitation each year"
          todayLabel="Today"
          todayValue={impact.startsToday}
          withLabel={`With ${name}`}
          withValue={impact.startsWithCentral}
          delta={impact.extraCentral}
          deltaLabel={`more people starting cardiac rehabilitation a year (${pct(takeUp.central)} take-up)`}
          deltaColumnLabel="More starting"
        />
        <PdpTileRow>
          <Tile
            value={impact.eligible.toLocaleString()}
            label="Eligible each year"
            sub={`${(ref.acs_eligible ?? 0).toLocaleString()} after a heart attack or similar, ${(ref.hf_eligible ?? 0).toLocaleString()} with heart failure`}
          />
          <Tile
            value={`${impact.startsToday.toLocaleString()} (${impact.uptakeTodayPct}%)`}
            label="Starting rehabilitation today"
            sub={`${impact.notStarting.toLocaleString()} eligible people do not start`}
          />
          <Tile
            value={`${impact.extraLow.toLocaleString()}–${impact.extraHigh.toLocaleString()}`}
            label={`More starting with ${name} / yr`}
            sub={`If ${pct(takeUp.conservative)}–${pct(takeUp.evidence_led)} of people who do not start today take it up`}
          />
          <Tile
            value={impact.gapToAmbition.toLocaleString()}
            label="Gap to NHS uptake ambition / yr"
            sub={`${pct(ACS_UPTAKE_AMBITION)} after a heart attack, ${pct(HF_UPTAKE_AMBITION)} with heart failure`}
          />
        </PdpTileRow>
        <h3 className="nhsuk-heading-s">What this means</h3>
        <p>
          About {impact.uptakeTodayPct}% of the {impact.eligible.toLocaleString()} people eligible for cardiac rehabilitation in {place} start it
          today. Offering {name} to those who do not could add {impact.extraLow.toLocaleString()}–
          {impact.extraHigh.toLocaleString()} starts a year, raising uptake to about {impact.uptakeWithCentralPct}% at the central
          estimate. That would close roughly {Math.round((impact.extraCentral / Math.max(impact.gapToAmbition, 1)) * 100)}% of
          the gap to the NHS ambition.
        </p>
        <p className="nhsuk-body-s nhsuk-u-secondary-text-colour">
          {model.take_up_note} Eligible and starting figures: {ref.source}.
        </p>
      </PdpSection>

      <PdpSection
        id="local-value-worth"
        shareKey="narrative-economics"
        title={pdpSectionTitle('local-value-worth', { appName: app.app_name })}
        description="Costs per person are from NICE’s assessment. Cash and capacity are reported separately."
      >
        <PdpTileRow>
          <Tile
            value={`${gbp(impact.costPerPersonOffered)} against ${gbp(impact.conventionalCostPerPerson)}`}
            label="Cost per person offered rehabilitation"
            sub={`${name}, including the licence, against conventional rehabilitation: about ${gbp(impact.savingPerPersonOffered)} less`}
          />
          <Tile
            value={`${formatGbp(impact.licenceLow)}–${formatGbp(impact.licenceHigh)}`}
            label="Licences for the extra people starting / yr"
            sub={`${gbp(model.licence_gbp_per_patient)} per patient, excluding VAT`}
          />
          <Tile
            value={`${formatGbp(implLow)}–${formatGbp(implHigh)}`}
            label="One-off set-up"
            sub={`Plus ${gbp(model.training_gbp_per_15_staff)} training for every 15 staff`}
          />
          <Tile
            value={`${gbp(model.ten_year_conventional_gbp_per_person - model.ten_year_gbp_per_person)} less per person`}
            label="Over 10 years"
            sub={`${gbp(model.ten_year_gbp_per_person)} against ${gbp(model.ten_year_conventional_gbp_per_person)}, same health benefit · ${pct(model.probability_cost_effective_20k)} chance of being cost-effective at £20,000 per QALY`}
          />
        </PdpTileRow>
        {narrative.commissioner_economics?.cash_vs_capacity ? (
          <div className="nhsuk-inset-text">
            <span className="nhsuk-u-visually-hidden">Information: </span>
            <p className="nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-1">Cash vs capacity</p>
            <p>{narrative.commissioner_economics.cash_vs_capacity}</p>
            <p>
              People who would not otherwise do rehabilitation are new activity: their licences are a cost that buys health
              benefit, not a saving.
            </p>
          </div>
        ) : null}
        <p className="nhsuk-body-s nhsuk-u-secondary-text-colour">
          {model.source} &middot; take-up {pct(takeUp.conservative)}–{pct(takeUp.evidence_led)} of people not starting today
          &middot; price {gbp(model.licence_gbp_per_patient)} per patient.
        </p>
      </PdpSection>
    </>
  )
}
