import { describe, it, expect } from 'vitest'
import { computeCardiacRehabImpact, type CardiacRehabValueModel } from '@/lib/localData/cardiacRehabImpact'
import { getLocalReferenceData } from '@/lib/localData/referenceData'
import { PDP_DEMO_CONTEXT, pdpLocalValueCondition } from '@/lib/pdpSections'
import { getAppBySlug } from '@/lib/data'

const heartbuddy = getAppBySlug('gro-health-heartbuddy')!
const model = heartbuddy.local_value_model as CardiacRehabValueModel

describe('cardiac rehabilitation local value', () => {
  it('turns on for HeartBuddy but not for cardiac products without a model', () => {
    expect(pdpLocalValueCondition(heartbuddy)).toBe('cardiac_rehab')
    expect(pdpLocalValueCondition(getAppBySlug('myheart'))).toBeNull()
    expect(pdpLocalValueCondition(getAppBySlug('luscii-copd'))).toBe('copd')
  })

  it('models extra starts among people who do not start rehabilitation today', () => {
    const ref = getLocalReferenceData(PDP_DEMO_CONTEXT, 'cardiac_rehab')!
    const impact = computeCardiacRehabImpact(ref, model)
    expect(impact.notStarting).toBe(ref.eligible_cohort - ref.rehab_starts!)
    expect(impact.extraLow).toBeLessThan(impact.extraCentral)
    expect(impact.extraCentral).toBeLessThan(impact.extraHigh)
    expect(impact.startsWithCentral).toBe(ref.rehab_starts! + impact.extraCentral)
    expect(impact.uptakeTodayPct).toBe(31)
    expect(impact.gapToAmbition).toBeGreaterThan(impact.extraCentral)
    expect(impact.licenceHigh).toBe(impact.extraHigh * 250)
  })

  it('uses NICE per-person costs', () => {
    const ref = getLocalReferenceData(PDP_DEMO_CONTEXT, 'cardiac_rehab')!
    const impact = computeCardiacRehabImpact(ref, model)
    expect(impact.costPerPersonOffered).toBeCloseTo(234.88, 2)
    expect(impact.savingPerPersonOffered).toBeCloseTo(41.33, 2)
  })
})
