// Markup from nhsuk-frontend 10.7.2 components/notification-banner/template.njk.
// The dismiss control is a separate exception (D5) and is not part of this wrapper.

export function NotificationBanner({
  titleText = 'Important',
  titleId = 'nhsuk-notification-banner-title',
  text,
}: {
  titleText?: string
  titleId?: string
  text?: string
}) {
  return (
    <div
      className="nhsuk-notification-banner"
      data-module="nhsuk-notification-banner"
      role="region"
      aria-labelledby={titleId}
    >
      <div className="nhsuk-notification-banner__header">
        <h2 className="nhsuk-notification-banner__title" id={titleId}>
          {titleText}
        </h2>
      </div>
      <div className="nhsuk-notification-banner__content">
        <p className="nhsuk-notification-banner__heading">{text}</p>
      </div>
    </div>
  )
}
