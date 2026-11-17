'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * A list of repeating form groups the supplier can add to, remove from and,
 * optionally, reorder.
 * [Provenance: Bespoke — neither the NHS nor the GOV.UK design system has an
 * "add another" component. Adapted from the MoJ "Add another" pattern (as the
 * onboarding multi-upload is): each item is an NHS fieldset with a numbered
 * legend and actions are NHS secondary buttons. Focus moves to the new item's
 * first field after Add, to the moved item's legend after a move, and to the
 * nearest item's legend after Remove.]
 */
export function AddAnotherList<T>({
  id,
  items,
  onChange,
  newItem,
  itemName,
  renderItem,
  reorderable = false,
}: {
  id: string
  items: T[]
  onChange: (items: T[]) => void
  newItem: () => T
  /** Singular noun for legends and buttons, e.g. "step" or "publication". */
  itemName: string
  /** The NHS form fields for one item. `update` merges changes into it. */
  renderItem: (item: T, index: number, update: (next: T) => void) => ReactNode
  /** Show Move up / Move down (for ordered lists such as pathway steps). */
  reorderable?: boolean
}) {
  const focusTarget = useRef<{ index: number; field: boolean } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const addRef = useRef<HTMLButtonElement>(null)
  const label = itemName.charAt(0).toUpperCase() + itemName.slice(1)

  useEffect(() => {
    const target = focusTarget.current
    if (target === null) return
    focusTarget.current = null
    const fieldset = containerRef.current?.querySelector<HTMLElement>(`#${id}-item-${target.index}`)
    if (!fieldset) {
      addRef.current?.focus()
      return
    }
    const field = target.field ? fieldset.querySelector<HTMLElement>('input, textarea, select') : null
    ;(field ?? fieldset.querySelector<HTMLElement>(`#${id}-item-${target.index}-legend`))?.focus()
  })

  const replace = (index: number, next: T) => onChange(items.map((item, i) => (i === index ? next : item)))
  const remove = (index: number) => {
    focusTarget.current = { index: Math.max(0, Math.min(index, items.length - 2)), field: false }
    onChange(items.filter((_, i) => i !== index))
  }
  const move = (index: number, by: -1 | 1) => {
    const target = index + by
    if (target < 0 || target >= items.length) return
    const next = [...items]
    ;[next[index], next[target]] = [next[target], next[index]]
    focusTarget.current = { index: target, field: false }
    onChange(next)
  }
  const add = () => {
    focusTarget.current = { index: items.length, field: true }
    onChange([...items, newItem()])
  }

  return (
    <div id={id} ref={containerRef}>
      {items.map((item, index) => (
        <fieldset key={index} id={`${id}-item-${index}`} className="nhsuk-fieldset nhsuk-u-margin-bottom-6">
          <legend
            id={`${id}-item-${index}-legend`}
            tabIndex={-1}
            className="nhsuk-fieldset__legend nhsuk-fieldset__legend--s"
          >
            {label} {index + 1}
          </legend>
          {renderItem(item, index, (next) => replace(index, next))}
          <div className="nhsuk-button-group">
            {reorderable && index > 0 && (
              <button
                className="nhsuk-button nhsuk-button--secondary"
                data-module="nhsuk-button"
                type="button"
                onClick={() => move(index, -1)}
              >
                Move up<span className="nhsuk-u-visually-hidden"> {itemName} {index + 1}</span>
              </button>
            )}
            {reorderable && index < items.length - 1 && (
              <button
                className="nhsuk-button nhsuk-button--secondary"
                data-module="nhsuk-button"
                type="button"
                onClick={() => move(index, 1)}
              >
                Move down<span className="nhsuk-u-visually-hidden"> {itemName} {index + 1}</span>
              </button>
            )}
            <button
              className="nhsuk-button nhsuk-button--secondary"
              data-module="nhsuk-button"
              type="button"
              onClick={() => remove(index)}
            >
              Remove<span className="nhsuk-u-visually-hidden"> {itemName} {index + 1}</span>
            </button>
          </div>
        </fieldset>
      ))}
      <button
        ref={addRef}
        className="nhsuk-button nhsuk-button--secondary"
        data-module="nhsuk-button"
        type="button"
        onClick={add}
      >
        {items.length === 0 ? `Add a ${itemName}` : `Add another ${itemName}`}
      </button>
    </div>
  )
}
