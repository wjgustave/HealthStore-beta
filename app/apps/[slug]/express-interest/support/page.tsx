import SupportStep from '@/components/eoi/journey/steps/SupportStep'
import { Page } from '@/components/app/Page'

export default async function ExpressInterestSupportPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams
  return (
    <Page>
      <SupportStep returnToCheck={from === 'check'} />
    </Page>
  )
}
