// Markup from nhsuk-frontend 10.7.2 components/checkboxes/template.njk.

export type CheckboxItem = {
  value: string
  text: string
  id?: string
  checked?: boolean
  disabled?: boolean
  hint?: { text?: string; classes?: string }
  label?: { visuallyHiddenText?: string }
}

export function Checkboxes({
  fieldset,
  hint,
  name = 'checkboxes',
  idPrefix,
  id,
  items = [],
  small,
  onChange,
}: {
  /** Leave out for a single checkbox that needs no group legend, as in the template's "without fieldset" example. */
  fieldset?: { legend?: { heading?: string; text?: string; size?: string; classes?: string } } | null
  hint?: { text?: string }
  name?: string
  idPrefix?: string
  id?: string
  items?: CheckboxItem[]
  small?: boolean
  onChange?: (value: string, checked: boolean) => void
}) {
  const prefix = idPrefix || id || name
  const legend = fieldset?.legend
  const legendText = legend?.heading || legend?.text
  const heading = Boolean(legend?.heading)
  const hintId = hint?.text ? `${prefix}-hint` : undefined

  const inner = (
    <>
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
          const itemHintId = item.hint?.text ? `${itemId}-item-hint` : undefined
          const describedBy = [fieldset ? undefined : hintId, itemHintId].filter(Boolean).join(' ') || undefined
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
                disabled={item.disabled || undefined}
                aria-describedby={describedBy}
                onChange={onChange ? (event) => onChange(item.value, event.target.checked) : undefined}
              />
              <label className="nhsuk-label nhsuk-checkboxes__label" htmlFor={itemId}>
                {item.text}
                {item.label?.visuallyHiddenText ? (
                  <span className="nhsuk-u-visually-hidden"> {item.label.visuallyHiddenText}</span>
                ) : null}
              </label>
              {item.hint?.text ? (
                <div
                  className={['nhsuk-hint nhsuk-checkboxes__hint', item.hint.classes].filter(Boolean).join(' ')}
                  id={itemHintId}
                >
                  {item.hint.text}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </>
  )

  return (
    <div className="nhsuk-form-group">
      {fieldset ? (
        <fieldset className="nhsuk-fieldset" aria-describedby={hintId}>
          {inner}
        </fieldset>
      ) : (
        inner
      )}
    </div>
  )
}
