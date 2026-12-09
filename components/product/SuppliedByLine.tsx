import Link from 'next/link'
import type { App } from '@/lib/data'
import { supplierPathForApp } from '@/lib/suppliers'

/** "Supplied by {supplier}" in bold body text. The name links to the supplier page. */
export function SuppliedByLine({ app }: { app: App }) {
  const name = typeof app.supplier_name === 'string' ? app.supplier_name.trim() : ''
  if (!name) return null
  const href = supplierPathForApp(app)
  return (
    <p className="nhsuk-u-font-weight-bold">
      Supplied by {href ? <Link className="nhsuk-link" href={href}>{name}</Link> : name}
    </p>
  )
}
