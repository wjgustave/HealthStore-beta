'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/nhsuk/Button'
import { Radios } from '@/components/nhsuk/Radios'
import { getStoredConsent, setStoredConsent, type AnalyticsConsent } from '@/lib/cookieConsentStorage'

export function CookiePreferenceForm() {
  const [choice, setChoice] = useState<AnalyticsConsent>('rejected')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const stored = getStoredConsent()
    if (stored) setChoice(stored)
    setReady(true)
  }, [])

  if (!ready) return null

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setStoredConsent(choice)
        window.location.reload()
      }}
    >
      <Radios
        name="analytics-cookies"
        id="analytics-cookies"
        fieldset={{
          legend: {
            text: 'Analytics cookies',
            size: 'm',
          },
        }}
        items={[
          {
            value: 'analytics',
            text: 'Use analytics cookies',
            checked: choice === 'analytics',
          },
          {
            value: 'rejected',
            text: 'Do not use analytics cookies',
            checked: choice === 'rejected',
          },
        ]}
        onChange={(value) => setChoice(value as AnalyticsConsent)}
      />
      <Button text="Save cookie preference" variant="brand" type="submit" />
    </form>
  )
}
