// Markup from nhsuk-frontend 10.7.2 components/do-dont-list/template.njk.

const TICK =
  'M11.4 17.5a2 2 0 0 1-2.7.1h-.1L4 12.8a1.5 1.5 0 0 1 2.1-2L10 14.7l8.1-8.1a1.5 1.5 0 1 1 2.2 2l-8.9 9Z'
const CROSS =
  'M17 18.5c-.4 0-.8-.1-1.1-.4l-10-10c-.6-.6-.6-1.6 0-2.1.6-.6 1.5-.6 2.1 0l10 10c.6.6.6 1.5 0 2.1-.3.3-.6.4-1 .4z M7 18.5c-.4 0-.8-.1-1.1-.4-.6-.6-.6-1.5 0-2.1l10-10c.6-.6 1.5-.6 2.1 0 .6.6.6 1.5 0 2.1l-10 10c-.3.3-.6.4-1 .4z'

function Icon({ name }: { name: 'tick' | 'cross' }) {
  return (
    <svg
      className={`nhsuk-icon nhsuk-icon--${name}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      focusable="false"
      aria-hidden="true"
    >
      <path d={name === 'tick' ? TICK : CROSS} />
    </svg>
  )
}

export function DoDontList({
  heading,
  headingLevel = 3,
  icon = 'tick',
  items = [],
}: {
  heading?: { text?: string } | string
  headingLevel?: 2 | 3 | 4
  icon?: 'tick' | 'cross'
  items?: { text: string }[]
}) {
  const headingText = typeof heading === 'string' ? heading : heading?.text
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4'
  return (
    <div className="nhsuk-card nhsuk-card--feature">
      <div className="nhsuk-card__content">
        <Heading className="nhsuk-card__heading">{headingText}</Heading>
        <ul className={`nhsuk-list nhsuk-list--${icon}`} role="list">
          {items.map((item) => (
            <li key={item.text}>
              <Icon name={icon} />
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
