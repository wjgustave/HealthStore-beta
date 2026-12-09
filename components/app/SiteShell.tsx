'use client'

import { usePathname } from 'next/navigation'
import type { App } from '@/lib/data'
import { CompareBasketProvider, useCompareBasket } from '@/components/CompareBasketProvider'
import { EoiProvider } from '@/components/EoiProvider'
import { Footer } from '@/components/nhsuk/Footer'
import { Header } from '@/components/nhsuk/Header'
import { SkipLink } from '@/components/nhsuk/SkipLink'
import { DesignSystemInit } from '@/components/nhsuk/DesignSystemInit'
import { RouteFocus } from '@/components/app/RouteFocus'
import { PhaseBanner } from '@/components/govuk/PhaseBanner'
import {
  PORTAL_NAME,
  PORTAL_PATHS,
  PORTAL_SERVICE_NAME,
  isSupplierPortalPath,
} from '@/lib/supplierPortal'

/** The Funding index is not part of this prototype. */
const SHOW_FUNDING_INDEX = false

const COPYRIGHT =
  'NHS HealthStore — prototype based on publicly available information as of March 2026.'

export default function SiteShell({
  children,
  allApps,
}: {
  children: React.ReactNode
  allApps: App[]
}) {
  return (
    <CompareBasketProvider allApps={allApps}>
      <EoiProvider>
        <ShellChrome>{children}</ShellChrome>
      </EoiProvider>
    </CompareBasketProvider>
  )
}

function ShellChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? ''
  const { ids } = useCompareBasket()
  const isPortal = isSupplierPortalPath(pathname)
  const fullWidth = pathname === '/'
  const homeHref = isPortal ? PORTAL_PATHS.dashboard : '/'
  const compareHref =
    ids.length > 0 ? `/compare?ids=${ids.map((id) => encodeURIComponent(id)).join(',')}` : '/compare'

  const items = isPortal
    ? [
        {
          href: PORTAL_PATHS.dashboard,
          text: 'Dashboard',
          current: pathname === PORTAL_PATHS.dashboard,
        },
        {
          href: PORTAL_PATHS.products,
          text: 'Product management',
          current:
            pathname === PORTAL_PATHS.products || pathname.startsWith(`${PORTAL_PATHS.products}/`),
        },
        {
          href: PORTAL_PATHS.published,
          text: 'Published pages',
          current:
            pathname === PORTAL_PATHS.published || pathname.startsWith(`${PORTAL_PATHS.published}/`),
        },
      ]
    : [
        { href: '/about', text: 'About', current: pathname === '/about' },
        {
          href: '/catalogue',
          text: 'Product catalogue',
          current:
            pathname === '/catalogue' ||
            pathname.startsWith('/catalogue/') ||
            pathname.startsWith('/apps/'),
        },
        {
          href: compareHref,
          text: 'Comparison tool',
          current: pathname === '/compare',
        },
        ...(SHOW_FUNDING_INDEX
          ? [{ href: '/funding', text: 'Funding index', current: pathname === '/funding' }]
          : []),
        {
          href: '/guidance-and-resources',
          text: 'Guidance and resources',
          current: pathname === '/guidance-and-resources' || pathname.startsWith('/guidance-and-resources/'),
        },
      ]
  // The NHS header script moves navigation items into its "More" list on narrow screens,
  // so React must replace the whole header, never single items, when the navigation changes.
  const navigationKey = items
    .map((item) => `${item.href}|${item.text}|${item.current ? 1 : 0}`)
    .join(';')

  return (
    <>
      <SkipLink />
      <Header
        key={navigationKey}
        service={{
          text: isPortal ? PORTAL_SERVICE_NAME : 'NHS Commissioning Store',
          href: homeHref,
        }}
        navigation={{ items }}
      />
      <PhaseBanner
        id="govuk-components"
        tag={{ text: 'Alpha' }}
        text="This is a new service. Help us improve it and give your feedback."
      />
      {fullWidth ? (
        // The home page replaces the template's main block: each band holds its own width container.
        children
      ) : (
        // Each page renders Page, which supplies beforeContent and the main wrapper.
        <div className="nhsuk-width-container">{children}</div>
      )}
      <Footer
        meta={{
          items: [
            { href: '/cookies', text: 'Cookies' },
            { href: PORTAL_PATHS.dashboard, text: PORTAL_NAME },
            ...(isPortal ? [{ href: '/supplier-portal/clear-data', text: 'Clear data' }] : []),
          ],
        }}
        copyright={{ text: COPYRIGHT }}
      />
      <DesignSystemInit refreshKey={navigationKey} />
      <RouteFocus />
    </>
  )
}
