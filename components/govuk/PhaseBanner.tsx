// Markup from govuk-frontend 6.6.0 components/phase-banner/template.njk.
// The tag is the <strong class="govuk-tag"> the phase banner macro emits.

export function PhaseBanner({
  tag,
  text,
  html,
  id,
}: {
  tag: { text: string }
  text?: string
  html?: string
  id?: string
}) {
  return (
    <div className="govuk-phase-banner govuk-width-container" id={id}>
      <p className="govuk-phase-banner__content">
        <strong className="govuk-tag govuk-phase-banner__content__tag">{tag.text}</strong>
        {html ? (
          <span className="govuk-phase-banner__text" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <span className="govuk-phase-banner__text">{text}</span>
        )}
      </p>
    </div>
  )
}
