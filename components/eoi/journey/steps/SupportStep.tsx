'use client'

import { Fragment, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { HELP_OPTIONS, useEoiJourney, type FieldError } from '../EoiJourneyProvider'
import { BackLink, ErrorSummary, TextInputField, useStepHeadingFocus } from '../shared'
import { Button } from '@/components/nhsuk/Button'

export default function SupportStep() {
  const router = useRouter()
  const returnToCheck = useSearchParams().get('from') === 'check'
  const { basePath, data, update, hydrated, detailsComplete } = useEoiJourney()
  const headingRef = useStepHeadingFocus()
  const [errors, setErrors] = useState<FieldError[]>([])

  // Guard: details and a verified email come first.
  useEffect(() => {
    if (!hydrated) return
    if (!detailsComplete) router.replace(`${basePath}/details`)
    else if (!data.verified) router.replace(`${basePath}/verify`)
  }, [hydrated, detailsComplete, data.verified, basePath, router])

  function errorFor(field: string): string | undefined {
    return errors.find((e) => e.field === field)?.message
  }

  function handleSubmit() {
    const errs: FieldError[] = []
    if (data.help.length === 0) {
      errs.push({
        field: `eoi-help-${HELP_OPTIONS[0].id}`,
        message: 'Select what support you need',
      })
    }
    if (data.help.includes('other') && !data.helpOtherDetails.trim()) {
      errs.push({
        field: 'eoi-help-other-details',
        message: 'Give more details about the support you need',
      })
    }
    if (errs.length > 0) {
      setErrors(errs)
      return
    }
    router.push(returnToCheck ? `${basePath}/check-answers` : `${basePath}/timing`)
  }

  const groupError = Boolean(errorFor(`eoi-help-${HELP_OPTIONS[0].id}`))

  return (
    <>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <BackLink href={returnToCheck ? `${basePath}/check-answers` : `${basePath}/verify`} />
          <ErrorSummary errors={errors} />
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault()
              handleSubmit()
            }}
          >
            <div className={`nhsuk-form-group${groupError ? ' nhsuk-form-group--error' : ''}`}>
              <fieldset
                className="nhsuk-fieldset"
                aria-describedby={groupError ? 'eoi-help-hint eoi-help-error' : 'eoi-help-hint'}
              >
                <legend className="nhsuk-fieldset__legend nhsuk-fieldset__legend--xl">
                  <h1 ref={headingRef} tabIndex={-1} className="nhsuk-fieldset__heading">
                    What support do you need?
                  </h1>
                </legend>
                <div id="eoi-help-hint" className="nhsuk-hint">
                  Select all that apply.
                </div>
                {groupError ? (
                  <span className="nhsuk-error-message" id="eoi-help-error">
                    <span className="nhsuk-u-visually-hidden">Error: </span>Select what help you need
                  </span>
                ) : null}
                <div className="nhsuk-checkboxes" data-module="nhsuk-checkboxes">
                  {HELP_OPTIONS.map((o) => {
                    const isOther = o.id === 'other'
                    const checked = data.help.includes(o.id)
                    return (
                      <Fragment key={o.id}>
                        <div className="nhsuk-checkboxes__item">
                          <input
                            className="nhsuk-checkboxes__input"
                            id={`eoi-help-${o.id}`}
                            name="eoi-help"
                            type="checkbox"
                            value={o.id}
                            checked={checked}
                            data-aria-controls={isOther ? 'conditional-eoi-help-other' : undefined}
                            onChange={(e) =>
                              update({
                                help: e.target.checked
                                  ? [...data.help, o.id]
                                  : data.help.filter((x) => x !== o.id),
                              })
                            }
                          />
                          <label
                            className="nhsuk-label nhsuk-checkboxes__label"
                            htmlFor={`eoi-help-${o.id}`}
                          >
                            {o.label}
                          </label>
                        </div>
                        {isOther ? (
                          <div
                            className={`nhsuk-checkboxes__conditional${checked ? '' : ' nhsuk-checkboxes__conditional--hidden'}`}
                            id="conditional-eoi-help-other"
                          >
                            <TextInputField
                              id="eoi-help-other-details"
                              label="Give details"
                              error={errorFor('eoi-help-other-details')}
                              value={data.helpOtherDetails}
                              onChange={(e) => update({ helpOtherDetails: e.target.value })}
                            />
                          </div>
                        ) : null}
                      </Fragment>
                    )
                  })}
                </div>
              </fieldset>
            </div>
            <Button variant="brand" type="submit" text="Continue" />
          </form>
        </div>
      </div>
    </>
  )
}
