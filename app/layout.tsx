import type { Metadata } from 'next'
import './styles/nhsuk.scss'
import './styles/govuk.scss'
import './styles/app.scss'
import SiteShell from '@/components/app/SiteShell'
import CookieConsentRoot from '@/components/CookieConsentRoot'
import { isAlphaLineFromEnv } from '@/lib/alphaLine'
import { getAllApps } from '@/lib/data'

export const metadata: Metadata = {
  title: 'NHS HealthStore',
  description: 'Decision-support tool for NHS digital health technology procurement',
}

const BODY_CLASS_SCRIPT =
  "document.body.className += ' js-enabled' + ('noModule' in HTMLScriptElement.prototype ? ' nhsuk-frontend-supported govuk-frontend-supported' : '');"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const allApps = getAllApps()
  const alphaLine = isAlphaLineFromEnv()
  const shell = <SiteShell allApps={allApps}>{children}</SiteShell>

  return (
    <html lang="en">
      <head>
        <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async />
      </head>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: BODY_CLASS_SCRIPT }} />
        {alphaLine ? shell : <CookieConsentRoot>{shell}</CookieConsentRoot>}
      </body>
    </html>
  )
}
