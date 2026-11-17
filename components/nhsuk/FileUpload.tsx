// Markup from nhsuk-frontend 10.7.2 components/file-upload/template.njk.

import { labelIsHeading, labelSize, labelText, type FieldLabel } from './formLabel'

export function FileUpload({
  label,
  id,
  name,
}: {
  label?: FieldLabel
  id?: string
  name?: string
}) {
  const fieldId = id || name || 'file-upload'
  const text = labelText(label)
  const size = labelSize(label)
  const heading = labelIsHeading(label)
  return (
    <div className="nhsuk-form-group nhsuk-file-upload" data-module="nhsuk-file-upload">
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
      <input className="nhsuk-file-upload__input" id={fieldId} name={name} type="file" />
    </div>
  )
}
