import type { IcbReferenceData } from '@/lib/content/productModel'

/** Long Term Plan cardiac rehabilitation uptake ambitions (NACR). */
export const ACS_UPTAKE_AMBITION = 0.85
export const HF_UPTAKE_AMBITION = 0.33

/** `local_value_model` on a cardiac rehabilitation product record. */
export type CardiacRehabValueModel = {
  type: 'cardiac_rehab_uptake'
  take_up_among_non_starters: { conservative: number; central: number; evidence_led: number }
  take_up_note: string
  licence_gbp_per_patient: number
  delivery_gbp_per_person: number
  licence_gbp_per_person_offered: number
  conventional_gbp_per_person: number
  ten_year_gbp_per_person: number
  ten_year_conventional_gbp_per_person: number
  probability_cost_effective_20k: number
  implementation_gbp: [number, number]
  training_gbp_per_15_staff: number
  source: string
}

export type CardiacRehabImpact = {
  eligible: number
  startsToday: number
  notStarting: number
  uptakeTodayPct: number
  extraLow: number
  extraCentral: number
  extraHigh: number
  startsWithCentral: number
  uptakeWithCentralPct: number
  /** Starts needed a year to meet the 85% (ACS) and 33% (heart failure) ambitions. */
  ambitionStarts: number
  gapToAmbition: number
  /** Per person offered, NICE model: HeartBuddy delivery + licence against conventional rehabilitation. */
  costPerPersonOffered: number
  conventionalCostPerPerson: number
  savingPerPersonOffered: number
  licenceLow: number
  licenceHigh: number
}

const pct = (n: number, d: number) => (d > 0 ? Math.round((n / d) * 100) : 0)

/**
 * Cardiac rehabilitation uptake model: the product is offered to eligible people
 * who do not start rehabilitation today, and a share of them take it up. Costs are
 * NICE's per-person figures; the take-up range is an illustrative assumption.
 */
export function computeCardiacRehabImpact(ref: IcbReferenceData, model: CardiacRehabValueModel): CardiacRehabImpact {
  const eligible = ref.eligible_cohort
  const startsToday = ref.rehab_starts ?? 0
  const notStarting = Math.max(0, eligible - startsToday)
  const takeUp = model.take_up_among_non_starters
  const extraLow = Math.round(notStarting * takeUp.conservative)
  const extraCentral = Math.round(notStarting * takeUp.central)
  const extraHigh = Math.round(notStarting * takeUp.evidence_led)
  const startsWithCentral = startsToday + extraCentral

  const ambitionStarts = Math.round(
    (ref.acs_eligible ?? 0) * ACS_UPTAKE_AMBITION + (ref.hf_eligible ?? 0) * HF_UPTAKE_AMBITION,
  )

  const costPerPersonOffered = model.delivery_gbp_per_person + model.licence_gbp_per_person_offered

  return {
    eligible,
    startsToday,
    notStarting,
    uptakeTodayPct: pct(startsToday, eligible),
    extraLow,
    extraCentral,
    extraHigh,
    startsWithCentral,
    uptakeWithCentralPct: pct(startsWithCentral, eligible),
    ambitionStarts,
    gapToAmbition: Math.max(0, ambitionStarts - startsToday),
    costPerPersonOffered,
    conventionalCostPerPerson: model.conventional_gbp_per_person,
    savingPerPersonOffered: model.conventional_gbp_per_person - costPerPersonOffered,
    licenceLow: extraLow * model.licence_gbp_per_patient,
    licenceHigh: extraHigh * model.licence_gbp_per_patient,
  }
}
