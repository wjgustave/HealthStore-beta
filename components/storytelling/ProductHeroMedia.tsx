import type { ReactNode } from 'react'

/**
 * Product hero with split media on the NHS grid: identity/proposition on the left,
 * media on the right, collapsing to one column on small screens.
 */
export function ProductHeroMedia({
  identity,
  media,
  className = '',
}: {
  identity: ReactNode
  media: ReactNode
  className?: string
}) {
  return (
    <div className={`nhsuk-grid-row${className ? ` ${className}` : ''}`}>
      <div className="nhsuk-grid-column-one-half">{identity}</div>
      <div className="nhsuk-grid-column-one-half">{media}</div>
    </div>
  )
}

/** Embedded video in the NHS images markup, full width of its column. */
export function ProductHeroVideo({
  src,
  title,
  caption,
}: {
  src: string
  title: string
  caption?: ReactNode
}) {
  return (
    <figure className="nhsuk-image nhsuk-u-width-full">
      <iframe className="nhsuk-image__img" src={src} title={title} height="315" allowFullScreen loading="lazy" />
      {caption ? <figcaption className="nhsuk-image__caption">{caption}</figcaption> : null}
    </figure>
  )
}

/** Demo / call-to-action card for the hero media slot (secondary card when a placeholder). */
export function ProductHeroDemoCard({
  title,
  children,
  links,
  placeholder = false,
}: {
  title: ReactNode
  children?: ReactNode
  links?: ReactNode
  placeholder?: boolean
}) {
  return (
    <div className={placeholder ? 'nhsuk-card nhsuk-card--secondary' : 'nhsuk-card'}>
      <div className="nhsuk-card__content">
        <h2 className="nhsuk-card__heading nhsuk-heading-m">{title}</h2>
        {children ? <p className="nhsuk-card__description">{children}</p> : null}
        {links ? <div className="nhsuk-u-margin-top-3">{links}</div> : null}
      </div>
    </div>
  )
}

export default ProductHeroMedia
