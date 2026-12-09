import copdRef from '@/content/local/copd-reference.json'
import cardiacRehabRef from '@/content/local/cardiac-rehab-reference.json'
import type { IcbReferenceData } from '@/lib/content/productModel'
import type { CommissionerContext } from '@/lib/context/types'

export type LocalReferenceCondition = 'copd' | 'cardiac_rehab'

type ReferenceFile = { national: Omit<IcbReferenceData, 'icb_id' | 'icb_name'>; icbs: IcbReferenceData[] }

const REFERENCE: Record<LocalReferenceCondition, ReferenceFile> = {
  copd: copdRef as ReferenceFile,
  cardiac_rehab: cardiacRehabRef as ReferenceFile,
}

export function getLocalReferenceData(
  ctx: CommissionerContext,
  condition: LocalReferenceCondition = 'copd',
): IcbReferenceData | null {
  const file = REFERENCE[condition]
  if (ctx.geography_type === 'national' || !ctx.geography_id) {
    return {
      icb_id: 'E92000001',
      icb_name: condition === 'copd' ? 'England (illustrative baseline)' : 'England',
      ...file.national,
    }
  }
  return file.icbs.find((i) => i.icb_id === ctx.geography_id) ?? null
}
