import type { PathwayStep } from '@/lib/content/productModel'
import { Details } from '@/components/nhsuk/Details'

const CHANGE_TAG: Partial<Record<NonNullable<PathwayStep['change']>, { label: string; className: string }>> = {
  added: { label: 'New', className: 'nhsuk-tag nhsuk-tag--green' },
  changed: { label: 'Changed', className: 'nhsuk-tag nhsuk-tag--blue' },
}

const STEP_CLASS: Partial<Record<NonNullable<PathwayStep['change']>, string>> = {
  added: 'app-pathway__step app-pathway__step--added',
  changed: 'app-pathway__step app-pathway__step--changed',
}

/** "Step one → step two [New]" — the text version, also used by the supplier portal. */
export function pathwayText(steps: PathwayStep[]): string {
  return steps
    .map((s) => {
      const tag = s.change ? CHANGE_TAG[s.change] : undefined
      return tag ? `${s.label} (${tag.label.toLowerCase()})` : s.label
    })
    .join(', then ')
}

/**
 * Current pathway against the pathway with the product. Recorded exception:
 * no NHS or GOV.UK pathway component. Built from NHS parts — Tag for new and
 * changed steps, Details for the text version. Steps are real ordered lists;
 * the arrows are aria-hidden.
 *
 * Used by the PDP "How X changes a treatment pathway" section, the supplier
 * portal preview and the pathway editor's live diagram, so all three match.
 */
export default function PathwayDiagram({
  productName,
  currentSteps,
  futureSteps,
}: {
  productName: string
  currentSteps: PathwayStep[]
  futureSteps: PathwayStep[]
}) {
  const hasCurrent = currentSteps.length > 0
  const hasFuture = futureSteps.length > 0
  if (!hasCurrent && !hasFuture) return null

  return (
    <div>
      <div className={hasCurrent && hasFuture ? 'app-pathway' : 'app-pathway app-pathway--single'}>
        {hasCurrent && <Column heading="Current pathway" current steps={currentSteps} />}
        {hasCurrent && hasFuture && (
          <div className="app-pathway__divider" aria-hidden="true">
            →
          </div>
        )}
        {hasFuture && <Column heading={`With ${productName}`} steps={futureSteps} />}
      </div>
      <Details summary="Text-only pathway description">
        {hasCurrent && (
          <p>
            <strong>Current pathway:</strong> {pathwayText(currentSteps)}.
          </p>
        )}
        {hasFuture && (
          <p className="nhsuk-u-margin-bottom-0">
            <strong>With {productName}:</strong> {pathwayText(futureSteps)}.
          </p>
        )}
      </Details>
    </div>
  )
}

function Column({ heading, current = false, steps }: { heading: string; current?: boolean; steps: PathwayStep[] }) {
  return (
    <div className={current ? 'app-pathway__column' : 'app-pathway__column app-pathway__column--future'}>
      <h3 className={current ? 'app-pathway__heading app-pathway__heading--current' : 'app-pathway__heading'}>{heading}</h3>
      <ol className="app-pathway__steps" aria-label={heading}>
        {steps.map((step, i) => {
          const tag = step.change ? CHANGE_TAG[step.change] : undefined
          return (
            <li key={step.id}>
              <div className={(step.change && STEP_CLASS[step.change]) || 'app-pathway__step'}>
                {step.label}
                {tag && <strong className={`${tag.className} app-pathway__tag`}>{tag.label}</strong>}
              </div>
              {i < steps.length - 1 && (
                <div className="app-pathway__arrow" aria-hidden="true">
                  ↓
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
