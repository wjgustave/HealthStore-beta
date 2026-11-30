import TimingStep from '@/components/eoi/journey/steps/TimingStep'
import { Page } from '@/components/app/Page'

export default async function ExpressInterestTimingPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams
  return (
    <Page>
      <TimingStep returnToCheck={from === 'check'} />
    </Page>
  )
}
