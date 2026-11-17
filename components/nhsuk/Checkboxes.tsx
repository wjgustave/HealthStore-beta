// Markup from nhsuk-frontend 10.7.2 components/checkboxes/template.njk.

export type CheckboxItem = {
  value: string
  text: string
  id?: string
  checked?: boolean
}

export function Checkboxes({
  fieldset,
  hint,
  name = 'checkboxes',
  id,
  items = [],
  small,
  onChange,
}: {
  fieldset?: { legend?: { heading?: string; text?: string; size?: string; classes?: string } }
  hint?: { text?: string }
  name?: string
  id?: string
  items?: CheckboxItem[]
  small?: boolean
  onChange?: (value: string, checked: boolean) => void
}) {
  const prefix = id || name
  const legend = fieldset?.legend
  const legendText = legend?.heading || legend?.text
  const heading = Boolean(legend?.heading)
  const hintId = hint?.text ? `${prefix}-hint` : undefined

  return (
    <div className="nhsuk-form-group">
      <fieldset className="nhsuk-fieldset" aria-describedby={hintId}>
        {legendText ? (
          <legend
            className={['nhsuk-fieldset__legend', legend?.size ? `nhsuk-fieldset__legend--${legend.size}` : '', legend?.classes ?? '']
              .filter(Boolean)
              .join(' ')}
          >
            {heading ? <h1 className="nhsuk-fieldset__heading">{legendText}</h1> : legendText}
          </legend>
        ) : null}
        {hint?.text ? (
          <div className="nhsuk-hint" id={hintId}>
            {hint.text}
          </div>
        ) : null}
        <div className={['nhsuk-checkboxes', small ? 'nhsuk-checkboxes--small' : ''].filter(Boolean).join(' ')} data-module="nhsuk-checkboxes">
          {items.map((item, index) => {
            const itemId = item.id || (index === 0 ? prefix : `${prefix}-${index + 1}`)
            return (
              <div className="nhsuk-checkboxes__item" key={itemId}>
                <input
                  className="nhsuk-checkboxes__input"
                  id={itemId}
                  name={name}
                  type="checkbox"
                  value={item.value}
                  defaultChecked={onChange ? undefined : item.checked || undefined}
                  checked={onChange ? Boolean(item.checked) : undefined}
                  onChange={onChange ? (event) => onChange(item.value, event.target.checked) : undefined}
                />
                <label className="nhsuk-label nhsuk-checkboxes__label" htmlFor={itemId}>
                  {item.text}
                </label>
              </div>
            )
          })}
        </div>
      </fieldset>
    </div>
  )
}
