function TickIcon() {
  return (
    <svg
      className="nhsuk-icon nhsuk-icon__tick"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      width="34"
      height="34"
    >
      <path strokeWidth="4" strokeLinecap="round" d="M18.4 7.8l-8.5 8.4L5.6 12" stroke="#007f3b" />
    </svg>
  )
}

function CrossIcon() {
  return (
    <svg
      className="nhsuk-icon nhsuk-icon__cross"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      width="34"
      height="34"
    >
      <path
        d="M17 18.5c-.4 0-.8-.1-1.1-.4l-10-10c-.6-.6-.6-1.6 0-2.1.6-.6 1.5-.6 2.1 0l10 10c.6.6.6 1.5 0 2.1-.3.3-.6.4-1 .4z"
        fill="#d5281b"
      />
      <path
        d="M7 18.5c-.4 0-.8-.1-1.1-.4-.6-.6-.6-1.5 0-2.1l10-10c.6-.6 1.5-.6 2.1 0 .6.6.6 1.5 0 2.1l-10 10c-.3.3-.6.4-1 .4z"
        fill="#d5281b"
      />
    </svg>
  )
}

/**
 * NHS Do and don't list, from `do-dont-list/template.njk`. [Provenance: NHS]
 * The label is an `h3`, the template's default: each list sits under a piece's `h2`.
 */
export function DoDontList({
  title,
  type,
  items,
}: {
  title: string
  type: 'tick' | 'cross'
  items: string[]
}) {
  return (
    <div className="nhsuk-do-dont-list">
      <h3 className="nhsuk-do-dont-list__label">{title}</h3>
      <ul className={`nhsuk-list ${type === 'tick' ? 'nhsuk-list--tick' : 'nhsuk-list--cross'}`} role="list">
        {items.map(item => (
          <li key={item}>
            {type === 'tick' ? <TickIcon /> : <CrossIcon />}
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
