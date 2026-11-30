import type { ReactNode } from 'react'

export type ProcessStep = {
  title: ReactNode
  /** A string is wrapped in a paragraph; other content is rendered as given. */
  description?: ReactNode
  /** Optional media (image/placeholder), beside the text from tablet width and after it on mobile. */
  media?: ReactNode
}

/**
 * Numbered process steps. The number is an NHS blue circle (E13), the same
 * treatment as the NHS Notify home page. The list marker is hidden so the
 * circle is the only number.
 */
export function ProcessSteps({
  steps,
  className = '',
}: {
  steps: ProcessStep[]
  className?: string
}) {
  return (
    <ol className={`app-steps${className ? ` ${className}` : ''}`}>
      {steps.map((step, i) => (
        <li key={i}>
          <div className="nhsuk-grid-row">
            <div className={step.media ? 'nhsuk-grid-column-one-half' : 'nhsuk-grid-column-full'}>
              <h3 className="nhsuk-heading-m nhsuk-u-margin-bottom-3 app-step__heading">
                <span className="app-step__number">{i + 1}</span>
                <span className="app-step__title">{step.title}</span>
              </h3>
              <div className="app-step__body">
                {typeof step.description === 'string' ? <p>{step.description}</p> : step.description}
              </div>
            </div>
            {step.media ? <div className="nhsuk-grid-column-one-half">{step.media}</div> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default ProcessSteps
