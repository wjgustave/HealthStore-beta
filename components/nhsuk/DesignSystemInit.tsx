'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { initAll } from 'nhsuk-frontend'

// Re-run after a client navigation so components in the new page are started,
// and when `refreshKey` changes so a remounted component is started again.
// GOV.UK is limited to the element that wraps GOV.UK components.
export function DesignSystemInit({ refreshKey = '' }: { refreshKey?: string }) {
  const pathname = usePathname()

  useEffect(() => {
    initAll()
    const scope = document.getElementById('govuk-components')
    if (!scope) return
    void import('govuk-frontend').then((mod) => {
      mod.initAll(scope)
    })
  }, [pathname, refreshKey])

  return null
}
