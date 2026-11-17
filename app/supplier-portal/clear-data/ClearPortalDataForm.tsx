'use client'

import { useState } from 'react'
import { clearSupplierPortal } from '@/components/supplier-portal/useSupplierPortal'
import { Button } from '@/components/nhsuk/Button'
import { Panel } from '@/components/nhsuk/Panel'
import { PORTAL_PATHS } from '@/lib/supplierPortal'

export function ClearPortalDataForm() {
  const [cleared, setCleared] = useState(false)

  if (cleared) {
    return (
      <>
        <Panel heading="Data cleared" text="Supplier portal edits and onboarding forms saved in this browser have been removed." />
        <Button href={PORTAL_PATHS.signIn} variant="brand" text="Continue" />
      </>
    )
  }

  return (
    <>
      <h1 className="nhsuk-heading-l">Clear data?</h1>
      <p>This signs you out and removes every portal edit and onboarding form saved in this browser. This action cannot be undone.</p>
      <Button
        type="button"
        variant="warning"
        text="Yes, clear data"
        onClick={() => {
          clearSupplierPortal()
          setCleared(true)
        }}
      />
      <Button href={PORTAL_PATHS.dashboard} variant="secondary" text="Cancel" />
    </>
  )
}
