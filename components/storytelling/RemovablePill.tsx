'use client'

import type { ReactNode } from 'react'

/**
 * Filter label. With `onRemove` it is a small secondary NHS button reading
 * "Remove filter: <label>"; without it, a static NHS tag.
 */
export function RemovablePill({
  children,
  onRemove,
  className = '',
}: {
  children: ReactNode
  onRemove?: () => void
  /** Kept for existing callers; the visible text already names the action and filter. */
  removeLabel?: string
  className?: string
}) {
  if (!onRemove) {
    return <strong className={`nhsuk-tag${className ? ` ${className}` : ''}`}>{children}</strong>
  }
  return (
    <button
      type="button"
      className={`nhsuk-button nhsuk-button--secondary nhsuk-button--small${className ? ` ${className}` : ''}`}
      data-module="nhsuk-button"
      onClick={onRemove}
    >
      Remove filter: {children}
    </button>
  )
}

export default RemovablePill
