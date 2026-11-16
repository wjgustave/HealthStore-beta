'use client'

import { Button } from '@/components/nhsuk/Button'
import { clearStoredConsent } from '@/lib/cookieConsentStorage'

export default function ResetCookieConsentButton() {
  return (
    <Button
      text="Show cookie banner again"
      variant="brand"
      type="button"
      onClick={() => {
        clearStoredConsent()
        window.location.reload()
      }}
    />
  )
}
