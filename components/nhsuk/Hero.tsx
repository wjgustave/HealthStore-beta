// Markup from nhsuk-frontend 10.7.2 components/hero/template.njk.
// The hero includes its own width container, so a screen puts it outside the shell main.

export function Hero({
  heading,
  text,
  border = true,
}: {
  heading?: string | { text?: string }
  text?: string
  border?: boolean
}) {
  const headingText = typeof heading === 'string' ? heading : heading?.text
  return (
    <section className={['nhsuk-hero', border ? 'nhsuk-hero--border' : ''].filter(Boolean).join(' ')}>
      <div className="nhsuk-width-container">
        <div className="nhsuk-grid-row">
          <div className="nhsuk-grid-column-two-thirds">
            <div className="nhsuk-hero__content">
              {headingText ? <h1 className="nhsuk-heading-xl nhsuk-hero__heading">{headingText}</h1> : null}
              {text ? <p className="nhsuk-body-l">{text}</p> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
