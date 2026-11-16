// Markup from govuk-frontend 6.6.0 components/cookie-banner/template.njk.
// NHS has no cookie banner.

export type CookieBannerAction = {
  text: string
  type?: string
  name?: string
  value?: string
  href?: string
  onClick?: () => void
}

export type CookieBannerMessage = {
  headingText?: string
  text?: string
  html?: string
  role?: string
  hidden?: boolean
  actions?: CookieBannerAction[]
}

export function CookieBanner({
  ariaLabel = 'Cookie banner',
  messages = [],
}: {
  ariaLabel?: string
  messages?: CookieBannerMessage[]
}) {
  return (
    <div className="govuk-cookie-banner" data-nosnippet role="region" aria-label={ariaLabel}>
      {messages.map((message, index) => (
        <div
          className="govuk-cookie-banner__message govuk-width-container"
          role={message.role as 'alert' | undefined}
          hidden={message.hidden || undefined}
          key={`${message.headingText ?? message.text ?? 'message'}-${index}`}
        >
          <div className="govuk-grid-row">
            <div className="govuk-grid-column-two-thirds">
              {message.headingText ? (
                <h2 className="govuk-cookie-banner__heading govuk-heading-m">{message.headingText}</h2>
              ) : null}
              {message.html ? (
                <div className="govuk-cookie-banner__content" dangerouslySetInnerHTML={{ __html: message.html }} />
              ) : (
                <div className="govuk-cookie-banner__content">
                  <p className="govuk-body">{message.text}</p>
                </div>
              )}
            </div>
          </div>
          {message.actions ? (
            <div className="govuk-button-group">
              {message.actions.map((action) =>
                action.href ? (
                  <a className="govuk-link" href={action.href} key={action.text}>
                    {action.text}
                  </a>
                ) : (
                  <button
                    type={(action.type as 'button' | 'submit') || 'submit'}
                    value={action.value}
                    name={action.name}
                    className="govuk-button"
                    data-module="govuk-button"
                    onClick={action.onClick}
                    key={action.text}
                  >
                    {action.text}
                  </button>
                ),
              )}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  )
}
