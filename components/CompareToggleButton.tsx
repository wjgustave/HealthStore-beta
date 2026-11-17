'use client'

import { useId } from 'react'
import { useCompareBasket } from '@/components/CompareBasketProvider'

/**
 * Adds a product to, or removes it from, the comparison tool. The label says
 * what pressing it will do. When the product cannot be added, the button stays
 * focusable and the reason shows as hint text below it.
 */
export function CompareToggleButton({ appId }: { appId: string }) {
  const { toggle, isInBasket, canAdd, ids, incompatibleCompareTooltip } = useCompareBasket()
  const reasonId = useId()
  const added = isInBasket(appId)
  const atCapacity = !added && ids.length >= 4
  const blocked = !added && !canAdd(appId)
  const reason = blocked
    ? atCapacity
      ? 'A maximum of 4 apps can be in the comparison tool.'
      : incompatibleCompareTooltip || undefined
    : undefined

  return (
    <>
      <button
        type="button"
        className="nhsuk-button nhsuk-button--secondary"
        data-module="nhsuk-button"
        aria-describedby={reason ? reasonId : undefined}
        onClick={() => {
          if (!blocked) toggle(appId)
        }}
      >
        {added ? 'Remove from compare' : 'Add to compare'}
      </button>
      {reason ? (
        <p className="nhsuk-hint" id={reasonId}>
          {reason}
        </p>
      ) : null}
    </>
  )
}
