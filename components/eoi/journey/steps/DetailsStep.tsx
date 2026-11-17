'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEoiJourney, type FieldError } from '../EoiJourneyProvider'
import { BackLink, ErrorSummary, TextInputField, useStepHeadingFocus } from '../shared'
import { Button } from '@/components/nhsuk/Button'

export default function DetailsStep() {
  const router = useRouter()
  const returnToCheck = useSearchParams().get('from') === 'check'
  const { basePath, data, update } = useEoiJourney()
  const headingRef = useStepHeadingFocus()
  const [errors, setErrors] = useState<FieldError[]>([])

  function errorFor(field: string): string | undefined {
    return errors.find((e) => e.field === field)?.message
  }

  function handleSubmit() {
    const errs: FieldError[] = []
    if (!data.name.trim()) errs.push({ field: 'eoi-name', message: 'Enter your full name' })
    if (!data.email.trim()) {
      errs.push({ field: 'eoi-email', message: 'Enter your NHS work email address' })
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errs.push({
        field: 'eoi-email',
        message: 'Enter an email address in the correct format, like name@nhs.net',
      })
    }
    if (!data.role.trim()) errs.push({ field: 'eoi-role', message: 'Enter your role' })
    if (!data.organisation.trim()) errs.push({ field: 'eoi-org', message: 'Enter your organisation' })
    if (errs.length > 0) {
      setErrors(errs)
      return
    }
    router.push(returnToCheck ? `${basePath}/check-answers` : `${basePath}/verify`)
  }

  return (
    <>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <BackLink href={returnToCheck ? `${basePath}/check-answers` : basePath} />
          <ErrorSummary errors={errors} />
          <h1 ref={headingRef} tabIndex={-1} className="nhsuk-heading-xl">
            Your details
          </h1>
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault()
              handleSubmit()
            }}
          >
            <TextInputField
              id="eoi-name"
              label="Full name"
              error={errorFor('eoi-name')}
              value={data.name}
              onChange={(e) => update({ name: e.target.value })}
              autoComplete="name"
              spellCheck={false}
            />
            <TextInputField
              id="eoi-email"
              label="NHS work email address"
              error={errorFor('eoi-email')}
              type="email"
              value={data.email}
              onChange={(e) => update({ email: e.target.value })}
              autoComplete="email"
              spellCheck={false}
            />
            <TextInputField
              id="eoi-role"
              label="Role"
              error={errorFor('eoi-role')}
              value={data.role}
              onChange={(e) => update({ role: e.target.value })}
            />
            <TextInputField
              id="eoi-org"
              label="Organisation or ICB"
              error={errorFor('eoi-org')}
              value={data.organisation}
              onChange={(e) => update({ organisation: e.target.value })}
              autoComplete="organization"
            />
            <TextInputField
              id="eoi-phone"
              label="Phone (optional)"
              type="tel"
              value={data.phone}
              onChange={(e) => update({ phone: e.target.value })}
              autoComplete="tel"
              spellCheck={false}
              className="nhsuk-input--width-20"
            />
            <Button variant="brand" type="submit" text="Continue" />
          </form>
        </div>
      </div>
    </>
  )
}
