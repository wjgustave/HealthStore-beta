import { youtubeEmbedUrl, youtubeVideoIdFromUrl } from '@/lib/youtube'

export type ProductVideoItem = {
  youtube_url: string
  title?: string
}

type Props = {
  videos: ProductVideoItem[]
  /** When true, omit outer card — for use inside another section (e.g. Expected impact and case studies). */
  embedded?: boolean
  /** When embedded, show the "Product videos" subheading (default true). */
  showHeading?: boolean
}

const DESCRIPTION = 'Short previews from the supplier’s YouTube channel. Opens in this page when you play.'

/**
 * Product videos. Recorded exception: no NHS or GOV.UK video component.
 * Each video is a plain titled iframe in the content flow with a text link to
 * the video as a fallback. No custom player, thumbnail or overlay.
 */
export default function ProductVideos({ videos, embedded = false, showHeading = true }: Props) {
  const resolved = videos
    .map((v) => {
      const id = youtubeVideoIdFromUrl(v.youtube_url)
      return id ? { ...v, id } : null
    })
    .filter(Boolean) as (ProductVideoItem & { id: string })[]

  if (resolved.length === 0) return null

  const videoList = (
    <ul className="app-video-list">
      {resolved.map((v) => (
        <li key={v.id}>
          <iframe
            className="app-video"
            title={v.title?.trim() || 'Product video'}
            src={youtubeEmbedUrl(v.id, false)}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
          <p className="nhsuk-body-s nhsuk-u-margin-bottom-0">
            <a className="nhsuk-link" href={v.youtube_url}>
              {v.title?.trim() || 'Play video'}
            </a>
          </p>
        </li>
      ))}
    </ul>
  )

  if (embedded) {
    return (
      <div>
        {showHeading && (
          <>
            <h2 className="nhsuk-heading-m">Product videos</h2>
            <p className="nhsuk-body-s nhsuk-u-secondary-text-colour">{DESCRIPTION}</p>
          </>
        )}
        {videoList}
      </div>
    )
  }

  return (
    <section className="nhsuk-card">
      <div className="nhsuk-card__content">
        <h2 className="nhsuk-card__heading">Product videos</h2>
        <p className="nhsuk-card__description">{DESCRIPTION}</p>
        {videoList}
      </div>
    </section>
  )
}
