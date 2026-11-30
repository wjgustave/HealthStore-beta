'use client'

import { useCompareBasket } from '@/components/CompareBasketProvider'
import { Checkboxes } from '@/components/nhsuk/Checkboxes'

const MAX_COMPARE = 4

const BLOCKED_HINT = {
  full: 'All slots are in use, remove a DTx to add another',
  condition: 'Comparison tool is being used by another condition. Clear Comparison tool to add to compare',
}

/**
 * Adds a product to, or removes it from, the comparison tool, as a single small NHS checkbox.
 * The item hint says how many compare slots are free. When the product cannot be added,
 * the checkbox is disabled and the hint gives the reason at full contrast (exception E15).
 */
export function CompareCheckbox({ appId, appName }: { appId: string; appName: string }) {
  const { toggle, isInBasket, addBlock, ids } = useCompareBasket()
  const block = addBlock(appId)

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
            : { text: `${MAX_COMPARE - ids.length} of ${MAX_COMPARE} compare slots available` },
        },
      ]}
      onChange={() => toggle(appId)}
    />
  )
}
