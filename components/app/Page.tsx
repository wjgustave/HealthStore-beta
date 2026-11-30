import type { ReactNode } from 'react'

/**
 * The body of the NHS page template (nhsuk-frontend 10.7.2 template.njk): the
 * beforeContent block, then the main wrapper. SiteShell supplies the width container.
 * Breadcrumbs and back links go in beforeContent, so the NHS spacing puts them
 * close to the header and leaves the main wrapper's top padding below them.
 */
export function Page({ beforeContent, children }: { beforeContent?: ReactNode; children?: ReactNode }) {
  return (
    <>
      {beforeContent}
      <main className="nhsuk-main-wrapper" id="maincontent">
        {children}
      </main>
    </>
  )
}
