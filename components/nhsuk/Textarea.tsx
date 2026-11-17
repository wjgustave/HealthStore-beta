// Markup from nhsuk-frontend 10.7.2 components/textarea/template.njk.

import { labelIsHeading, labelSize, labelText, type FieldLabel } from './formLabel'

export function Textarea({
  label,
  hint,
  name,
  id,
  rows = 5,
  errorMessage,
}: {
  label?: FieldLabel
  hint?: { text?: string }
  name?: string
  id?: string
  rows?: number
  errorMessage?: { text?: string }
}) {
  const fieldId = id || name || 'textarea'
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
      <textarea
        className={['nhsuk-textarea', error ? 'nhsuk-textarea--error' : ''].filter(Boolean).join(' ')}
        id={fieldId}
        name={name}
        rows={rows}
        aria-describedby={describedBy || undefined}
      />
    </div>
  )
}
