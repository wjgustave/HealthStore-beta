import type { ReactNode } from 'react'

export type ProcessStep = {
  title: ReactNode
  /** A string is wrapped in a paragraph; other content is rendered as given. */
  description?: ReactNode
  /** Optional media (image/placeholder), beside the text from tablet width and after it on mobile. */
  media?: ReactNode
}

/**
 * Numbered process steps as an NHS numbered list with a heading per step.
 */
export function ProcessSteps({
  steps,
  className = '',
}: {
  steps: ProcessStep[]
  className?: string
}) {
  return (
    <ol className={`nhsuk-list nhsuk-list--number${className ? ` ${className}` : ''}`}>
      {steps.map((step, i) => (
        <li key={i}>
          <div className="nhsuk-grid-row">
            <div className={step.media ? 'nhsuk-grid-column-one-half' : 'nhsuk-grid-column-full'}>
              <h3 className="nhsuk-heading-m nhsuk-u-margin-bottom-3">{step.title}</h3>
              {typeof step.description === 'string' ? <p>{step.description}</p> : step.description}
            </div>
            {step.media ? <div className="nhsuk-grid-column-one-half">{step.media}</div> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default ProcessSteps
