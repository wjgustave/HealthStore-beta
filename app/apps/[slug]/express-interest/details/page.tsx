import DetailsStep from '@/components/eoi/journey/steps/DetailsStep'

export default async function ExpressInterestDetailsPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  const { from } = await searchParams
  return <DetailsStep returnToCheck={from === 'check'} />
}
