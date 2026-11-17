// Markup from nhsuk-frontend 10.7.2 components/radios/template.njk.

export type RadioItem = {
  value: string
  text: string
  id?: string
  checked?: boolean
}

export function Radios({
  fieldset,
  name = 'radios',
  id,
  items = [],
  small,
  onChange,
}: {
  fieldset?: { legend?: { heading?: string; text?: string; size?: string; classes?: string } }
  name?: string
  id?: string
  items?: RadioItem[]
  small?: boolean
  onChange?: (value: string) => void
}) {
  const prefix = id || name
  const legend = fieldset?.legend
  const legendText = legend?.heading || legend?.text
  const heading = Boolean(legend?.heading)

  return (
    <div className="nhsuk-form-group">
      <fieldset className="nhsuk-fieldset">
        {legendText ? (
          <legend
            className={['nhsuk-fieldset__legend', legend?.size ? `nhsuk-fieldset__legend--${legend.size}` : '', legend?.classes ?? '']
              .filter(Boolean)
              .join(' ')}
          >
            {heading ? <h1 className="nhsuk-fieldset__heading">{legendText}</h1> : legendText}
          </legend>
        ) : null}
        <div className={['nhsuk-radios', small ? 'nhsuk-radios--small' : ''].filter(Boolean).join(' ')} data-module="nhsuk-radios">
          {items.map((item, index) => {
            const itemId = item.id || (index === 0 ? prefix : `${prefix}-${index + 1}`)
            return (
              <div className="nhsuk-radios__item" key={itemId}>
                <input
                  className="nhsuk-radios__input"
                  id={itemId}
                  name={name}
                  type="radio"
                  value={item.value}
                  defaultChecked={onChange ? undefined : item.checked || undefined}
                  checked={onChange ? Boolean(item.checked) : undefined}
                  onChange={onChange ? () => onChange(item.value) : undefined}
                />
                <label className="nhsuk-label nhsuk-radios__label" htmlFor={itemId}>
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
