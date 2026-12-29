// Markup from nhsuk-frontend 10.7.2 components/notification-banner/template.njk.
// The dismiss control is a separate exception (D5) and is not part of this wrapper.
// Placement and content follow service-manual.nhs.uk/design-system/components/notification-banners.

import type { ReactNode } from 'react'

export function NotificationBanner({
  titleText = 'Important',
  titleId = 'nhsuk-notification-banner-title',
  text,
  children,
}: {
  titleText?: string
  titleId?: string
  text?: string
  /** Extra content under the heading (e.g. the specific assurance reason). */
  children?: ReactNode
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
        {text ? <p className="nhsuk-notification-banner__heading">{text}</p> : null}
        {children}
      </div>
    </div>
  )
}
