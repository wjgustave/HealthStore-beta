import SupplierSignInForm from '@/components/supplier-portal/SupplierSignInForm'
import { PORTAL_SERVICE_NAME } from '@/lib/supplierPortal'
import { Page } from '@/components/app/Page'

export const metadata = { title: `Sign in — ${PORTAL_SERVICE_NAME}` }

export default async function SupplierSignInPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams
  return (
    <Page>
      <SupplierSignInForm nextParam={next ?? ''} />
    </Page>
  )
}
