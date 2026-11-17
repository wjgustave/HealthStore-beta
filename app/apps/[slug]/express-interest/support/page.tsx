import SupportStep from '@/components/eoi/journey/steps/SupportStep'

export default async function ExpressInterestSupportPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams
  return <SupportStep returnToCheck={from === 'check'} />
}
