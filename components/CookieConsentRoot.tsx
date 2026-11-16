'use client'

import { useCallback, useEffect, useState } from 'react'
import { CookieBanner } from '@/components/govuk/CookieBanner'
import HotjarWhenConsented from '@/components/HotjarWhenConsented'
import { getStoredConsent, setStoredConsent, type AnalyticsConsent } from '@/lib/cookieConsentStorage'

type ConsentUiState = 'pending' | 'undecided' | 'accepted-saved' | 'rejected-saved' | AnalyticsConsent

const QUESTION_HTML = [
  '<p class="govuk-body">We use essential cookies to make this prototype work - for example to keep you signed in when you choose to use your account.</p>',
  '<p class="govuk-body">We\'d also like to use analytics cookies so we can understand how to improve the NHS HealthStore.</p>',
].join('')

export default function CookieConsentRoot({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ConsentUiState>('pending')

  useEffect(() => {
    const stored = getStoredConsent()
    setState(stored ?? 'undecided')
  }, [])

  const accept = useCallback(() => {
    setStoredConsent('analytics')
    setState('accepted-saved')
  }, [])

  const reject = useCallback(() => {
    setStoredConsent('rejected')
    setState('rejected-saved')
  }, [])

  const hide = useCallback(() => {
    setState((current) => (current === 'rejected-saved' ? 'rejected' : 'analytics'))
  }, [])

  const analyticsOn = state === 'analytics' || state === 'undecided' || state === 'accepted-saved'

  return (
    <>
      {/*
        Opt-out policy (Round 4, CONSENT-1 B): analytics run while the banner is still
        showing (state 'undecided') and after the user accepts. They are only switched
        off once the user explicitly rejects. See /cookies for the user-facing wording.
      */}
      {analyticsOn ? <HotjarWhenConsented /> : null}
      {state === 'undecided' ? (
        <CookieBanner
          ariaLabel="Cookies on NHS HealthStore"
          messages={[
            {
              headingText: 'Cookies on NHS HealthStore',
              html: QUESTION_HTML,
              actions: [
                { text: 'Accept analytics cookies', type: 'button', onClick: accept },
                { text: 'Reject analytics cookies', type: 'button', onClick: reject },
                { text: 'View cookies', href: '/cookies' },
              ],
            },
          ]}
        />
      ) : null}
      {state === 'accepted-saved' || state === 'rejected-saved' ? (
        <CookieBanner
          ariaLabel="Cookies on NHS HealthStore"
          messages={[
            {
              text:
                state === 'accepted-saved'
                  ? 'Your cookie preferences have been saved. You have accepted analytics cookies.'
                  : 'Your cookie preferences have been saved. You have rejected analytics cookies.',
              role: 'alert',
              actions: [{ text: 'Hide cookie message', type: 'button', onClick: hide }],
            },
          ]}
        />
      ) : null}
      {children}
    </>
  )
}
