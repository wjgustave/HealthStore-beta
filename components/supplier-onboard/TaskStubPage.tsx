'use client'

import { useRouter } from 'next/navigation'
import { BackLink } from '@/components/nhsuk/BackLink'
import { Button } from '@/components/nhsuk/Button'
import { InsetText } from '@/components/nhsuk/InsetText'
import { formBasePath, type OnboardingSection, type OnboardingTask } from '@/lib/supplierOnboarding'

/**
 * Placeholder page for an onboarding task whose questions have not been
 * authored yet. Once `questions` are added in lib/supplierOnboarding.ts the
 * route renders TaskQuestionPage instead and this is no longer shown.
 */
export default function TaskStubPage({
  formId,
  task,
  section,
}: {
  formId: string
  task: OnboardingTask
  section: OnboardingSection
}) {
  const router = useRouter()
  const taskListHref = formBasePath(formId)

  return (
    <>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <BackLink href={taskListHref} />
          <h1 className="nhsuk-heading-xl">
            <span className="nhsuk-caption-l">{section.title}</span>
            {task.title}
          </h1>

          <InsetText text="Questions for this task will be added here." />

          <Button type="button" variant="secondary" onClick={() => router.push(taskListHref)} text="Cancel" />
        </div>
      </div>
    </>
  )
}
