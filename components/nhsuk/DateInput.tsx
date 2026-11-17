// Markup from nhsuk-frontend 10.7.2 components/date-input/template.njk.

const DEFAULT_ITEMS = [
  { name: 'day', label: 'Day', width: 2 },
  { name: 'month', label: 'Month', width: 2 },
  { name: 'year', label: 'Year', width: 4 },
]

export function DateInput({
  fieldset,
  hint,
  id = 'date-input',
  items = DEFAULT_ITEMS,
}: {
  fieldset?: { legend?: { heading?: string; text?: string; size?: string } }
  hint?: { text?: string }
  id?: string
  items?: { name: string; label: string; width: number }[]
}) {
  const legend = fieldset?.legend
  const legendText = legend?.heading || legend?.text
  const hintId = hint?.text ? `${id}-hint` : undefined
  return (
    <div className="nhsuk-form-group">
      <fieldset className="nhsuk-fieldset" role="group" aria-describedby={hintId}>
        {legendText ? (
          <legend className={['nhsuk-fieldset__legend', legend?.size ? `nhsuk-fieldset__legend--${legend.size}` : ''].filter(Boolean).join(' ')}>
            {legend?.heading ? <h1 className="nhsuk-fieldset__heading">{legendText}</h1> : legendText}
          </legend>
        ) : null}
        {hint?.text ? (
          <div className="nhsuk-hint" id={hintId}>
            {hint.text}
          </div>
        ) : null}
        <div className="nhsuk-date-input" id={id}>
          {items.map((item) => (
            <div className="nhsuk-date-input__item" key={item.name}>
              <div className="nhsuk-form-group">
                <label className="nhsuk-label nhsuk-date-input__label" htmlFor={`${id}-${item.name}`}>
                  {item.label}
                </label>
                <input
                  className={`nhsuk-input nhsuk-input--width-${item.width} nhsuk-date-input__input`}
                  id={`${id}-${item.name}`}
                  name={item.name}
                  type="text"
                  inputMode="numeric"
                />
              </div>
            </div>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
