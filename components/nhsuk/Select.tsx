// Markup from nhsuk-frontend 10.7.2 components/select/template.njk.

import { labelIsHeading, labelSize, labelText, type FieldLabel } from './formLabel'

type SelectItem = { value?: string; text?: string; selected?: boolean }

export function Select({
  label,
  name,
  id,
  items = [],
  hint,
  errorMessage,
}: {
  label?: FieldLabel
  name?: string
  id?: string
  items?: SelectItem[]
  hint?: { text?: string }
  errorMessage?: { text?: string }
}) {
  const fieldId = id || name || 'select'
  const text = labelText(label)
  const size = labelSize(label)
  const heading = labelIsHeading(label)
  const error = errorMessage?.text
  const describedBy = [hint?.text ? `${fieldId}-hint` : '', error ? `${fieldId}-error` : ''].filter(Boolean).join(' ')

  return (
    <div className={['nhsuk-form-group', error ? 'nhsuk-form-group--error' : ''].filter(Boolean).join(' ')}>
      {text && heading ? (
        <h1 className="nhsuk-label-wrapper">
          <label className={['nhsuk-label', size ? `nhsuk-label--${size}` : ''].filter(Boolean).join(' ')} htmlFor={fieldId}>
            {text}
          </label>
        </h1>
      ) : null}
      {text && !heading ? (
        <label className="nhsuk-label" htmlFor={fieldId}>
          {text}
        </label>
      ) : null}
      {hint?.text ? (
        <div className="nhsuk-hint" id={`${fieldId}-hint`}>
          {hint.text}
        </div>
      ) : null}
      {error ? (
        <span className="nhsuk-error-message" id={`${fieldId}-error`}>
          <span className="nhsuk-u-visually-hidden">Error: </span>
          {error}
        </span>
      ) : null}
      <select className={['nhsuk-select', error ? 'nhsuk-select--error' : ''].filter(Boolean).join(' ')} id={fieldId} name={name} aria-describedby={describedBy || undefined}>
        {items.map((item) => (
          <option value={item.value} selected={item.selected} key={item.value || item.text}>
            {item.text}
          </option>
        ))}
      </select>
    </div>
  )
}
