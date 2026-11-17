// Markup from nhsuk-frontend 10.7.2 components/character-count/template.njk.

import { labelIsHeading, labelSize, labelText, type FieldLabel } from './formLabel'

export function CharacterCount({
  label,
  hint,
  name,
  id,
  maxlength,
}: {
  label?: FieldLabel
  hint?: { text?: string }
  name?: string
  id?: string
  maxlength?: number
}) {
  const fieldId = id || name || 'character-count'
  const text = labelText(label)
  const size = labelSize(label)
  const heading = labelIsHeading(label)
  const describedBy = [`${fieldId}-info`, hint?.text ? `${fieldId}-hint` : ''].filter(Boolean).join(' ')

  return (
    <div className="nhsuk-form-group nhsuk-character-count" data-module="nhsuk-character-count" data-maxlength={maxlength}>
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
      <textarea className="nhsuk-textarea nhsuk-js-character-count" id={fieldId} name={name} rows={5} aria-describedby={describedBy} />
      <div className="nhsuk-hint nhsuk-character-count__message" id={`${fieldId}-info`}>
        {maxlength ? `You can enter up to ${maxlength} characters` : null}
      </div>
    </div>
  )
}
