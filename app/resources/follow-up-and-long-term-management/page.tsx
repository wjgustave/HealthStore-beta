import { GuidancePage } from '@/components/resources/GuidancePage'
import { guidanceMetadata } from '@/lib/guidanceLibrary'

export const metadata = guidanceMetadata('follow-up-and-long-term-management')

export default function FollowUpAndLongTermManagementPage() {
  return (
    <GuidancePage slug="follow-up-and-long-term-management">
      <p>Check who holds clinical responsibility after you prescribe a digital therapeutic.</p>
      <p>Find out what a patient should do if their condition gets worse.</p>
      <p>See what happens if a patient chooses not to use their digital therapeutic.</p>
    </GuidancePage>
  )
}
