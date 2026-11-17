'use client'

import { useState } from 'react'
import { useMounted } from '@/components/app/useMounted'
import { Button } from '@/components/nhsuk/Button'
import { Radios } from '@/components/nhsuk/Radios'
import { getStoredConsent, setStoredConsent, type AnalyticsConsent } from '@/lib/cookieConsentStorage'

/** The stored choice lives in the browser, so the form renders once the client has taken over. */
export function CookiePreferenceForm() {
  return useMounted() ? <PreferenceForm /> : null
}

function PreferenceForm() {
  const [choice, setChoice] = useState<AnalyticsConsent>(() => getStoredConsent() ?? 'rejected')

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
