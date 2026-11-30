import DetailsStep from '@/components/eoi/journey/steps/DetailsStep'
import { Page } from '@/components/app/Page'

export default async function ExpressInterestDetailsPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams
  return (
    <Page>
      <DetailsStep returnToCheck={from === 'check'} />
    </Page>
  )
}
