import type { EvidenceBasis } from '@/lib/content/productModel'
import { Tag } from '@/components/nhsuk/Tag'

const LABELS: Record<EvidenceBasis, string> = {
  observed_operational: 'Observed operational',
  evaluated_outcome: 'Evaluated outcome',
  modelled_economic: 'Modelled economic',
  strategic_qualitative: 'Strategic / qualitative',
}

const TAG_COLOUR: Record<EvidenceBasis, 'green' | 'blue' | 'grey' | 'white'> = {
  observed_operational: 'green',
  evaluated_outcome: 'blue',
  modelled_economic: 'grey',
  strategic_qualitative: 'white',
}

export default function EvidenceLabel({
  basis,
  strength,
  source,
  date,
}: {
  basis: EvidenceBasis
  strength?: string
  source?: string
  date?: string
}) {
  return (
    <div className="nhsuk-u-margin-bottom-3">
      <Tag text={LABELS[basis]} colour={TAG_COLOUR[basis]} />
      {strength ? <span className="nhsuk-body-s nhsuk-u-margin-left-2">Strength: {strength}</span> : null}
      {source ? (
        <p className="nhsuk-body-s nhsuk-u-margin-top-1 nhsuk-u-margin-bottom-0">
          Source: {source}{date ? ` · ${date}` : ''}
        </p>
      ) : null}
    </div>
  )
}
