'use client'

import { useId, type ReactNode } from 'react'

export type SegmentedOption<T extends string> = {
  value: T
  label: ReactNode
}

/**
 * View switcher as inline NHS radios (markup from nhsuk-frontend radios template).
 * The views it switches are rendered by the caller, so radios fit better than tabs.
 * `ariaLabel` becomes the visually hidden fieldset legend.
 */
export function SegmentedToggle<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
}: {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
  className?: string
}) {
  const name = useId()
  return (
    <div className={`nhsuk-form-group${className ? ` ${className}` : ''}`}>
      <fieldset className="nhsuk-fieldset">
        <legend className="nhsuk-fieldset__legend nhsuk-u-visually-hidden">{ariaLabel}</legend>
        <div className="nhsuk-radios nhsuk-radios--inline nhsuk-radios--small" data-module="nhsuk-radios">
          {options.map((option, i) => {
            const id = `${name}-${i + 1}`
            return (
              <div className="nhsuk-radios__item" key={option.value}>
                <input
                  className="nhsuk-radios__input"
                  id={id}
                  name={name}
                  type="radio"
                  value={option.value}
                  checked={option.value === value}
                  onChange={() => onChange(option.value)}
                />
                <label className="nhsuk-label nhsuk-radios__label" htmlFor={id}>
                  {option.label}
                </label>
              </div>
            )
          })}
        </div>
      </fieldset>
    </div>
  )
}

export default SegmentedToggle
