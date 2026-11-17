import { editorialImageSrc, resolveEditorialImageKey, type EditorialImageKey } from '@/lib/editorialPlaceholders'

type Props = {
  itemId: string
  imageKey?: EditorialImageKey | null
  /** Decorative placeholders — empty string for accessibility */
  alt?: string
  /** Extra classes for the figure. */
  className?: string
  priority?: boolean
}

/** Markup from nhsuk-frontend images template; the image keeps its own aspect ratio. */
export function EditorialImage({ itemId, imageKey, alt = '', className = '', priority }: Props) {
  const key = resolveEditorialImageKey(itemId, imageKey ?? undefined)
  return (
    <figure className={`nhsuk-image${className ? ` ${className}` : ''}`}>
      <img
        className="nhsuk-image__img"
        src={editorialImageSrc(key)}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
      />
    </figure>
  )
}
