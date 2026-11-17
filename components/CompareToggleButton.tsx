'use client'

import { useCompareBasket } from '@/components/CompareBasketProvider'
import { Button, type ButtonSize } from '@/components/ui/Button'

/** Matches `.badge-teal` (e.g. Self-management supervision badge). */
export function CompareToggleButton({
  appId,
  className = '',
  size = 'none',
  /** PDP hero: no border ring (catalogue cards keep bordered style). */
  borderless = false,
  /** Solid NHS grey-1 button (white text, black press shadow) — PDP hero next to Express interest. */
  solid = false,
}: {
  appId: string
  /** e.g. `sm:col-span-1 w-full` for catalogue card grid */
  className?: string
  size?: ButtonSize
  borderless?: boolean
  solid?: boolean
}) {
  const { toggle, isInBasket, canAdd, ids, incompatibleCompareTooltip } = useCompareBasket()
  const added = isInBasket(appId)
  const atCapacity = !added && ids.length >= 4
  /** Use aria-disabled (not native disabled) so the control stays in the tab order. */
  const blocked = !added && !canAdd(appId)

  return (
    <Button
      variant="secondary"
      pressed={added}
      borderless={borderless}
      size={size}
      aria-label={added ? 'Remove from compare' : 'Add to compare'}
      aria-pressed={added}
      ariaDisabled={blocked}
      disabledReason={
        blocked
          ? atCapacity
            ? 'A maximum of 4 apps can be in the comparison tool.'
            : incompatibleCompareTooltip || undefined
          : undefined
      }
      onClick={() => toggle(appId)}
      className={className}
    >
      {added ? 'Remove from compare' : 'Add to compare'}
    </Button>
  )
}
