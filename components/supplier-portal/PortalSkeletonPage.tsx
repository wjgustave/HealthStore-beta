import { InsetText } from '@/components/nhsuk/InsetText'
import { PortalBreadcrumb } from './PortalBreadcrumb'
import { Page } from '@/components/app/Page'

/**
 * Page for portal sections whose scope is still to be confirmed
 * (Account management, Contact us in the IA).
 */
export function PortalSkeletonPage({ title, lede }: { title: string; lede: string }) {
  return (
    <Page beforeContent={<PortalBreadcrumb items={[{ label: title }]} />}>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-xl">{title}</h1>
          <p className="nhsuk-lede-text">{lede}</p>
          <InsetText text="This section is not available yet." />
        </div>
      </div>
    </Page>
  )
}
