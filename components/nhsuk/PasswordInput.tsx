// Markup from nhsuk-frontend 10.7.2 components/password-input/template.njk.

import { labelIsHeading, labelSize, labelText, type FieldLabel } from './formLabel'

export function PasswordInput({
  label,
  name,
  id,
  value,
  errorMessage,
  onChange,
  autoFocus,
}: {
  label?: FieldLabel
  name?: string
  id?: string
  value?: string
  errorMessage?: { text?: string }
  onChange?: (value: string) => void
  autoFocus?: boolean
}) {
  const fieldId = id || name || 'password'
  const text = labelText(label)
  const size = labelSize(label)
  const heading = labelIsHeading(label)
  const error = errorMessage?.text

  return (
    <div
      className={['nhsuk-form-group', error ? 'nhsuk-form-group--error' : '', 'nhsuk-password-input'].filter(Boolean).join(' ')}
      data-module="nhsuk-password-input"
    >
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
      <div className="nhsuk-input-wrapper">
        <input
          className={['nhsuk-input', error ? 'nhsuk-input--error' : '', 'nhsuk-password-input__input', 'nhsuk-js-password-input-input'].filter(Boolean).join(' ')}
          id={fieldId}
          name={name}
          type="password"
          value={value}
          spellCheck={false}
          autoComplete="current-password"
          autoCapitalize="none"
          aria-describedby={error ? `${fieldId}-error` : undefined}
          onChange={onChange ? (event) => onChange(event.target.value) : undefined}
          autoFocus={autoFocus}
        />
        <button
          className="nhsuk-button nhsuk-button--secondary nhsuk-button--small nhsuk-password-input__toggle nhsuk-js-password-input-toggle"
          data-module="nhsuk-button"
          type="button"
          aria-label="Show password"
          aria-controls={fieldId}
          hidden
        >
          Show
        </button>
      </div>
    </div>
  )
}
