import NotFoundContent from '@/components/NotFoundContent'
import { Page } from '@/components/app/Page'

export const metadata = { title: 'Page not found — NHS HealthStore' }

/** Site-wide 404 (NHS "Page not found" pattern). */
export default function NotFound() {
  return (
    <Page>
      <NotFoundContent />
    </Page>
  )
}
