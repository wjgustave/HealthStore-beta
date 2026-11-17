import { Suspense } from 'react'
import { getAllApps } from '@/lib/data'
import CompareClient from './CompareClient'

export const metadata = { title: 'Comparison tool — NHS HealthStore' }

function CompareSkeleton() {
  return (
    <p role="status">Loading the comparison tool</p>
  )
}

export default function ComparePage() {
  const allApps = getAllApps()
  return (
    <Suspense fallback={<CompareSkeleton />}>
      <CompareClient allApps={allApps} />
    </Suspense>
  )
}
