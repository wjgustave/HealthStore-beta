'use client'

import { useEffect, useId, useState, type ReactNode } from 'react'
import { usePdpSharePrintOptional } from '@/components/PdpSharePrintContext'

export type CollapsibleVariant = 'card' | 'inline' | 'expander'

/**
 * Unified show/hide section on the official NHS Details component. Three variants:
 *  - `card`     — NHS Expander (`nhsuk-details nhsuk-expander`), open by default.
 *  - `inline`   — plain NHS Details for nesting inside other content, open by default.
 *  - `expander` — NHS Expander with PDP hash deep-linking and selective print
 *                 registration, closed by default.
 */
export function Collapsible({
  variant = 'card',
  title,
  description,
  defaultOpen,
  id,
  shareKey,
  children,
}: {
  variant?: CollapsibleVariant
  title: string
  description?: string
  /** Defaults: open for `card`/`inline`, closed for `expander`. */
  defaultOpen?: boolean
  /** `expander` only — hash deep-link target. */
  id?: string
  /** `expander` only — stable key for selective share/print on the PDP. */
  shareKey?: string
  children: ReactNode
}) {
  const isExpander = variant === 'expander'
  const [open, setOpen] = useState(defaultOpen ?? !isExpander)
  const panelId = useId()

  const ctx = usePdpSharePrintOptional()
  const printLayout = ctx?.printLayout ?? { mode: 'none' as const }
  const registerBlock = ctx?.registerBlock

  useEffect(() => {
    if (!isExpander || !shareKey || !registerBlock) return undefined
    return registerBlock(shareKey, title, description)
  }, [isExpander, shareKey, title, description, registerBlock])

  useEffect(() => {
    if (!isExpander || !id) return
    function sync() {
      if (typeof window !== 'undefined' && window.location.hash === `#${id}`) {
        setOpen(true)
        requestAnimationFrame(() => {
          document.getElementById(id!)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      }
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [isExpander, id])

  const mode = printLayout.mode
  const expandForPrint =
    isExpander && (mode === 'all' || (mode === 'include' && !!shareKey && printLayout.keys.has(shareKey)))
  const hideForPrint = isExpander && mode === 'include' && !!shareKey && !printLayout.keys.has(shareKey)

  const classNames = [
    'nhsuk-details',
    variant === 'inline' ? '' : 'nhsuk-expander',
    hideForPrint ? 'pdp-share-excluded-print' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <details
      id={isExpander ? id : undefined}
      className={classNames}
      open={open || expandForPrint}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary className="nhsuk-details__summary" aria-controls={panelId}>
        <span className="nhsuk-details__summary-text">{title}</span>
        {description ? (
          <span className="nhsuk-hint nhsuk-u-display-block nhsuk-u-margin-top-1 nhsuk-u-margin-bottom-0">
            {description}
          </span>
        ) : null}
      </summary>
      <div id={panelId} className="nhsuk-details__text">
        {children}
      </div>
    </details>
  )
}
