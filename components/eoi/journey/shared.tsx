'use client'

import { useEffect, useRef, type InputHTMLAttributes, type ReactNode, type Ref, type TextareaHTMLAttributes } from 'react'
import { ErrorSummary as NhsErrorSummary, InitError, initAll, isInitialised, setFocus } from 'nhsuk-frontend'
import type { FieldError } from './EoiJourneyProvider'

export { BackLink } from '@/components/nhsuk/BackLink'

/**
 * NHS error summary (components/error-summary/template.njk). The NHS script
 * focuses it and moves focus to the field when a link is followed. While errors
 * show, the page title is prefixed "Error: ".
 */
export function ErrorSummary({ errors, id }: { errors: FieldError[]; id?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const hasErrors = errors.length > 0

  useEffect(() => {
    const $root = ref.current
    if (!$root) return
    if (isInitialised($root, NhsErrorSummary.moduleName)) setFocus($root)
    else new NhsErrorSummary($root)
  }, [errors])

  useEffect(() => {
    if (!hasErrors) return
    document.title = `Error: ${document.title.replace(/^Error: /, '')}`
    return () => {
      document.title = document.title.replace(/^Error: /, '')
    }
  }, [hasErrors])

  if (!hasErrors) return null
  return (
    <div ref={ref} className="nhsuk-error-summary" id={id} data-module="nhsuk-error-summary">
      <div role="alert">
        <h2 className="nhsuk-error-summary__heading">There is a problem</h2>
        <div className="nhsuk-error-summary__body">
          <ul className="nhsuk-list nhsuk-error-summary__list">
            {errors.map((e) => (
              <li key={e.field}>
                <a href={`#${e.field}`}>{e.message}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/** Scrolls to top and focuses the page H1 on mount, mirroring a full page load. */
export function useStepHeadingFocus() {
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    window.scrollTo(0, 0)
    headingRef.current?.focus()
  }, [])
  return headingRef
}

/**
 * Starts NHS components (character count, checkboxes, radios, file upload)
 * rendered after the shell's initAll ran, for example behind the portal guard.
 */
export function initNhsComponents(scope: Element | null) {
  if (!scope) return
  initAll({
    scope,
    onError: (error) => {
      if (!(error instanceof InitError)) console.error(error)
    },
  })
}

type FieldProps = {
  id: string
  label: ReactNode
  /** Extra label classes, for example nhsuk-label--s or nhsuk-u-visually-hidden. */
  labelClassName?: string
  hint?: ReactNode
  error?: ReactNode
  formGroupClassName?: string
}

function formGroupClass(error: ReactNode, extra?: string) {
  return ['nhsuk-form-group', error ? 'nhsuk-form-group--error' : '', extra].filter(Boolean).join(' ')
}

function describedBy(id: string, hint: ReactNode, error: ReactNode, extra?: string) {
  return [extra, hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined
}

function FieldLabel({ id, label, className }: { id: string; label: ReactNode; className?: string }) {
  return (
    <label className={['nhsuk-label', className].filter(Boolean).join(' ')} htmlFor={id}>
      {label}
    </label>
  )
}

function FieldHintAndError({ id, hint, error }: { id: string; hint: ReactNode; error: ReactNode }) {
  return (
    <>
      {hint ? (
        <div className="nhsuk-hint" id={`${id}-hint`}>
          {hint}
        </div>
      ) : null}
      {error ? (
        <span className="nhsuk-error-message" id={`${id}-error`}>
          <span className="nhsuk-u-visually-hidden">Error: </span>
          {error}
        </span>
      ) : null}
    </>
  )
}

/**
 * Controlled NHS text input (components/input/template.njk): label, hint, error
 * message and input with aria-describedby listing the hint then the error.
 */
export function TextInputField({
  id,
  label,
  labelClassName,
  hint,
  error,
  formGroupClassName,
  className,
  inputRef,
  name,
  type = 'text',
  'aria-describedby': extraDescribedBy,
  ...input
}: FieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'children'> & { inputRef?: Ref<HTMLInputElement> }) {
  return (
    <div className={formGroupClass(error, formGroupClassName)}>
      <FieldLabel id={id} label={label} className={labelClassName} />
      <FieldHintAndError id={id} hint={hint} error={error} />
      <input
        {...input}
        ref={inputRef}
        className={['nhsuk-input', error ? 'nhsuk-input--error' : '', className].filter(Boolean).join(' ')}
        id={id}
        name={name ?? id}
        type={type}
        aria-describedby={describedBy(id, hint, error, extraDescribedBy)}
      />
    </div>
  )
}

/** Controlled NHS textarea (components/textarea/template.njk). */
export function TextareaField({
  id,
  label,
  labelClassName,
  hint,
  error,
  formGroupClassName,
  className,
  name,
  rows = 5,
  ...textarea
}: FieldProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'children'>) {
  return (
    <div className={formGroupClass(error, formGroupClassName)}>
      <FieldLabel id={id} label={label} className={labelClassName} />
      <FieldHintAndError id={id} hint={hint} error={error} />
      <textarea
        {...textarea}
        className={['nhsuk-textarea', error ? 'nhsuk-textarea--error' : '', className].filter(Boolean).join(' ')}
        id={id}
        name={name ?? id}
        rows={rows}
        aria-describedby={describedBy(id, hint, error)}
      />
    </div>
  )
}