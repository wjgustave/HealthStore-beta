// Markup from nhsuk-frontend 10.7.2 components/images/template.njk.

export function Images({
  src,
  alt = '',
  caption,
}: {
  src: string
  alt?: string
  caption?: { text?: string }
}) {
  return (
    <figure className="nhsuk-image">
      <img className="nhsuk-image__img" src={src} alt={alt} />
      {caption?.text ? <figcaption className="nhsuk-image__caption">{caption.text}</figcaption> : null}
    </figure>
  )
}
