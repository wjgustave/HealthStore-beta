// Markup from nhsuk-frontend 10.7.2 components/input/template.njk.

import { labelIsHeading, labelSize, labelText, type FieldLabel } from './formLabel'

export function Input({
  label,
  name,
  id,
  type = 'text',
  value,
  errorMessage,
  spellcheck,
  autoComplete,
  inputMode,
  inputmode,
  width,
  code,
  onChange,
  autoFocus,
}: {
  label?: FieldLabel
  name?: string
  id?: string
  type?: string
  value?: string
  errorMessage?: { text?: string }
  spellcheck?: boolean
  autoComplete?: string
  inputMode?: string
  inputmode?: string
  width?: number
  code?: boolean
  onChange?: (value: string) => void
  autoFocus?: boolean
}) {
  const fieldId = id || name || 'input'
  const text = labelText(label)
  const size = labelSize(label)
  const heading = labelIsHeading(label)
  const error = errorMessage?.text
  const inputClass = [
    'nhsuk-input',
    code ? 'nhsuk-input--code' : '',
    error ? 'nhsuk-input--error' : '',
    width ? `nhsuk-input--width-${width}` : '',
  ]
    .filter(Boolean)
    .join(' ')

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
      {error ? (
        <span className="nhsuk-error-message" id={`${fieldId}-error`}>
          <span className="nhsuk-u-visually-hidden">Error: </span>
          {error}
        </span>
      ) : null}
      <input
        className={inputClass}
        id={fieldId}
        name={name}
        type={type}
        value={value}
        spellCheck={spellcheck}
        autoComplete={autoComplete}
        inputMode={(inputMode || inputmode) as 'numeric' | undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        autoFocus={autoFocus}
      />
    </div>
  )
}
