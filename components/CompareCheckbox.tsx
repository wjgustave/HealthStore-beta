'use client'

import { useCompareBasket } from '@/components/CompareBasketProvider'
import { Checkboxes } from '@/components/nhsuk/Checkboxes'
import { MAX_COMPARE } from '@/lib/compareConditions'

const BLOCKED_HINT = {
  full: 'All slots are in use, remove a DTx to add another',
  condition: 'Comparison tool is being used by another condition. Clear Comparison tool to add to compare',
}

const slotsText = (free: number) => `${free} of ${MAX_COMPARE} compare slots available`

/**
 * Adds a product to, or removes it from, the comparison tool, as a single small NHS checkbox.
 * The item hint says how many compare slots are free. When the product cannot be added,
 * the checkbox is disabled and the hint gives the reason at full contrast (exception E15).
 * Screen readers do not re-read the hint when the box changes, so the new slot count is
 * also announced through the shared status region.
 */
export function CompareCheckbox({ appId, appName }: { appId: string; appName: string }) {
  const { toggle, isInBasket, addBlock, ids, announce } = useCompareBasket()
  const block = addBlock(appId)

  const handleChange = () => {
    const used = isInBasket(appId) ? ids.length - 1 : ids.length + 1
    toggle(appId)
    announce(slotsText(MAX_COMPARE - used))
  }

  return (
    <Checkboxes
      idPrefix={`compare-${appId}`}
      name="compare"
      small
      items={[
        {
          value: appId,
          text: 'Add to compare',
          label: { visuallyHiddenText: appName },
          checked: isInBasket(appId),
          disabled: block !== null,
          hint: block
            ? { text: BLOCKED_HINT[block], classes: 'app-disabled-hint' }
            : { text: slotsText(MAX_COMPARE - ids.length) },
        },
      ]}
      onChange={handleChange}
    />
  )
}
