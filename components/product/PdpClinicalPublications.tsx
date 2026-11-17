type Publication = {
  id?: string
  ref?: string
  authors?: string
  journal?: string
  year?: string | number
  url_doi?: string
  url_pubmed?: string
  url_pmc?: string
  url_full_text?: string
  source_label?: string
  type?: string
  type_label?: string
  peer_reviewed?: boolean
  setting?: string
  n?: number
  key_results?: string
}

/** "Clinical publications and evaluations" card grid — shared by Peer and patient experience (narrative) and the Evidence tab (non-narrative). */
export default function PdpClinicalPublications({
  publications,
  className = '',
  showHeading = true,
}: {
  publications: any[]
  className?: string
  showHeading?: boolean
}) {
  if (publications.length === 0) return null

  return (
    <div className={className || undefined}>
      {showHeading && <h3 className="nhsuk-heading-s">Clinical publications and evaluations</h3>}
      <ul className="nhsuk-grid-row nhsuk-card-group">
        {publications.map((s: any, i: number) => (
          <li key={s.id ?? i} className="nhsuk-grid-column-one-half nhsuk-card-group__item">
            <PublicationCard study={s} headingLevel={showHeading ? 4 : 3} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function PublicationCard({ study, headingLevel }: { study: Publication; headingLevel: 3 | 4 }) {
  const meta = [study.authors, study.journal, study.year].filter(Boolean).join(' · ')
  const links = [
    study.url_doi && !study.url_pubmed && { href: study.url_doi, label: 'DOI (opens in a new tab)' },
    study.url_pubmed && { href: study.url_pubmed, label: 'PubMed (opens in a new tab)' },
    study.url_pmc && { href: study.url_pmc, label: 'PMC (open) (opens in a new tab)' },
    study.url_full_text && !study.url_doi && !study.url_pubmed
      ? { href: study.url_full_text, label: study.source_label ? `${study.source_label} (opens in a new tab)` : 'Source (opens in a new tab)' }
      : null,
  ].filter(Boolean) as { href: string; label: string }[]

  const typeLabel = study.type_label ?? study.type ?? 'Publication'
  const labels = study.peer_reviewed
    ? ['Peer-reviewed', ...(study.type_label || study.type ? [typeLabel] : [])]
    : [typeLabel]
  const context = [study.setting || meta, study.n ? `n = ${study.n.toLocaleString()}` : ''].filter(Boolean)
  const Heading = headingLevel === 4 ? 'h4' : 'h3'

  return (
    <div className="nhsuk-card">
      <div className="nhsuk-card__content">
        <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-2">{labels.join(' · ')}</p>
        <Heading className="nhsuk-card__heading nhsuk-heading-s">{study.ref}</Heading>
        {context.length > 0 ? (
          <p className="nhsuk-body-s nhsuk-u-secondary-text-colour">{context.join(' · ')}</p>
        ) : null}
        {study.key_results ? <p>{study.key_results}</p> : null}
        {links.length > 0 ? (
          <ul className="nhsuk-list">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="nhsuk-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        ) : study.source_label ? (
          <p className="nhsuk-body-s">Source: {study.source_label}</p>
        ) : null}
      </div>
    </div>
  )
}
