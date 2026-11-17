import TimingStep from '@/components/eoi/journey/steps/TimingStep'

export default async function ExpressInterestTimingPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams
  return <TimingStep returnToCheck={from === 'check'} />
}
