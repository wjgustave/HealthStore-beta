'use client'

import { TEXTAREA_CHARACTER_LIMIT } from '@/lib/characterCount'
import type { TextareaHTMLAttributes } from 'react'

/**
 * NHS character count. [Provenance: NHS]
 * https://service-manual.nhs.uk/design-system/components/character-count
 *
 * The textarea and count message from components/character-count/template.njk.
 * Render it inside the form group the template outputs:
 * `<div className="nhsuk-form-group nhsuk-character-count" data-module="nhsuk-character-count" data-maxlength=…>`.
 * The NHS script adds the live count and the over-limit error state.
 */
export function NhsCharacterCount({
  id,
  describedBy,
  maxLength = TEXTAREA_CHARACTER_LIMIT,
  className,
  rows = 5,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { describedBy?: string; maxLength?: number }) {
  const infoId = `${id}-info`
  const invalid = Boolean(props['aria-invalid'])
  return (
    <>
      <textarea
        {...props}
        className={['nhsuk-textarea', invalid ? 'nhsuk-textarea--error' : '', 'nhsuk-js-character-count', className]
          .filter(Boolean)
          .join(' ')}
        id={id}
        rows={rows}
        aria-describedby={[infoId, describedBy].filter(Boolean).join(' ')}
      />
      <div className="nhsuk-hint nhsuk-character-count__message" id={infoId}>
        You can enter up to {maxLength} characters
      </div>
    </>
  )
}
