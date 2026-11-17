'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

// After a client navigation, move focus to the new page's h1 (or main when the
// heading has not rendered yet) so keyboard and screen reader users start at the
// new content. Next.js announces the new document title itself.
export function RouteFocus() {
  const pathname = usePathname()
  const previous = useRef(pathname)

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    if (window.location.hash) return
    const target = document.querySelector<HTMLElement>('main h1') ?? document.getElementById('maincontent')
    if (!target) return
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }, [pathname])

  return null
}
