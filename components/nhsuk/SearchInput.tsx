// Markup from nhsuk-frontend 10.7.2 components/search-input/template.njk.

import { labelIsHeading, labelSize, labelText, type FieldLabel } from './formLabel'

const SEARCH_ICON =
  'm20.7 18.9-4.1-4.1a7 7 0 1 0-1.4 1.4l4 4.1a1 1 0 0 0 1.5 0c.4-.4.4-1 0-1.4ZM6 10.6a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z'

export function SearchInput({
  label,
  hint,
  name,
  id,
  placeholder,
  width,
}: {
  label?: FieldLabel
  hint?: { text?: string; html?: string }
  name?: string
  id?: string
  placeholder?: string
  width?: number
}) {
  const fieldId = id || name || 'search'
  const text = labelText(label)
  const size = labelSize(label)
  const heading = labelIsHeading(label)
  const hintId = hint?.text || hint?.html ? `${fieldId}-hint` : undefined
  return (
    <div className="nhsuk-form-group nhsuk-search-input">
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
      {hint?.html ? <div className="nhsuk-hint" id={hintId} dangerouslySetInnerHTML={{ __html: hint.html }} /> : null}
      {!hint?.html && hint?.text ? (
        <div className="nhsuk-hint" id={hintId}>
          {hint.text}
        </div>
      ) : null}
      <div className="nhsuk-input-wrapper nhsuk-search-input__wrapper">
        <input
          className={['nhsuk-input', width ? `nhsuk-input--width-${width}` : '', 'nhsuk-search-input__input'].filter(Boolean).join(' ')}
          id={fieldId}
          name={name}
          type="search"
          aria-describedby={hintId}
          autoComplete="off"
          placeholder={placeholder}
        />
        <button className="nhsuk-button nhsuk-button--icon nhsuk-button--small nhsuk-search-input__button" data-module="nhsuk-button" type="submit" aria-label="Search">
          <svg className="nhsuk-icon nhsuk-icon--search" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" focusable="false" aria-hidden="true">
            <path d={SEARCH_ICON} />
          </svg>
        </button>
      </div>
    </div>
  )
}
