'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ErrorSummary, TextareaField, TextInputField } from '@/components/eoi/journey/shared'
import type { FieldError } from '@/components/eoi/journey/EoiJourneyProvider'
import { Button } from '@/components/nhsuk/Button'
import { InsetText } from '@/components/nhsuk/InsetText'
import {
  PORTAL_PATHS,
  PUBLISHED_PAGE_DUMMY_ANSWERS,
  type ContentField,
  type ReadOnlyRow,
} from '@/lib/supplierPortal'
import { publishedPageStatus, useAvailableManagedProducts } from './portalStatus'
import { StatusSummary } from './StatusSummary'
import { useSupplierPortal } from './useSupplierPortal'

/**
 * Edit a Commissioning Store page (product page or supplier page).
 *
 * User-entered content is editable (NHS form fields); content that comes from
 * onboarding is shown read-only in an NHS Summary list without Change links.
 * "Submit changes" saves the draft and opens Check your answers, where
 * confirming publishes the page straight away; "Save and exit" keeps edits;
 * "Cancel and exit" discards unsaved changes on this page.
 */
export default function PublishedPageEditor({
  pageId,
  caption,
  title,
  fields,
  defaults,
  readOnlyHeading,
  readOnlyIntro,
  readOnly,
  listProducts = false,
  viewHref,
  checkAnswersHref,
}: {
  pageId: string
  caption: string
  title: string
  fields: ContentField[]
  defaults: Record<string, string>
  readOnlyHeading: string
  readOnlyIntro: string
  readOnly: ReadOnlyRow[]
  /** Add a "Products on the HealthStore" row listing the supplier's onboarded products. */
  listProducts?: boolean
  /** Live page on the Commissioning Store, when there is one. */
  viewHref?: string
  /** Check your answers before submitting changes. */
  checkAnswersHref: string
}) {
  const router = useRouter()
  const { hydrated, getRecord, saveDraft } = useSupplierPortal()
  const [form, setForm] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<FieldError[]>([])

  const record = getRecord('pages', pageId)
  const { products } = useAvailableManagedProducts()
  const readOnlyRows = listProducts
    ? [...readOnly, { label: 'Products on the HealthStore', value: products.map((p) => p.name).join(', ') }]
    : readOnly

  useEffect(() => {
    if (!hydrated) return
    const initial: Record<string, string> = {}
    for (const f of fields) initial[f.id] = record.draft?.[f.id] ?? record.values?.[f.id] ?? defaults[f.id] ?? ''
    setForm(initial)
    // Prefill once, after stored state has been read.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated])

  const status = hydrated ? publishedPageStatus(record) : undefined

  if (!hydrated || !status) return null

  const trimmed = () => Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]))
  const fieldError = (fieldId: string) => errors.find((er) => er.field === `page-${fieldId}`)?.message

  function fillWithDummyText() {
    setForm((current) => {
      const next = { ...current }
      for (const f of fields) {
        next[f.id] = PUBLISHED_PAGE_DUMMY_ANSWERS[f.id] ?? `Example ${f.label.toLowerCase()}`
      }
      return next
    })
    setErrors([])
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const values = trimmed()
    const found: FieldError[] = []
    for (const f of fields) {
      if (!values[f.id]) {
        found.push({ field: `page-${f.id}`, message: `Enter ${f.label.toLowerCase()}` })
      }
    }
    setErrors(found)
    if (found.length > 0) return
    saveDraft('pages', pageId, values)
    router.push(checkAnswersHref)
  }

  return (
    <>
      {errors.length > 0 ? <ErrorSummary errors={errors} /> : null}

      <h1 className="nhsuk-heading-xl">
        <span className="nhsuk-caption-l">{caption}</span>
        {title}
      </h1>

      <StatusSummary
        status={status}
        lastUpdated={record.lastUpdated}
        commissioningStoreLink={
          viewHref && record.hasBeenPublished ? { href: viewHref, label: title } : undefined
        }
        draftMessage={
          status === 'unpublished'
            ? 'This page is not published yet, so commissioners cannot see it on the Commissioning Store. Add your content and submit your changes.'
            : 'You have changes saved that are not published. Commissioners will keep seeing the published version until you submit your changes.'
        }
      />

      <h2 id="your-content" className="nhsuk-heading-m nhsuk-u-margin-top-7">
        Your content
      </h2>
      <p>
        <button type="button" className="nhsuk-link" onClick={fillWithDummyText}>
          Fill with sample
        </button>
      </p>
      <form noValidate onSubmit={handleSubmit}>
        {fields.map((f) =>
          f.type === 'textarea' ? (
            <TextareaField
              key={f.id}
              id={`page-${f.id}`}
              name={f.id}
              label={f.label}
              hint={f.hint}
              error={fieldError(f.id)}
              rows={5}
              value={form[f.id] ?? ''}
              onChange={(e) => setForm((s) => ({ ...s, [f.id]: e.target.value }))}
            />
          ) : (
            <TextInputField
              key={f.id}
              id={`page-${f.id}`}
              name={f.id}
              label={f.label}
              hint={f.hint}
              error={fieldError(f.id)}
              className="nhsuk-input--width-30"
              value={form[f.id] ?? ''}
              onChange={(e) => setForm((s) => ({ ...s, [f.id]: e.target.value }))}
            />
          ),
        )}

        <h2 className="nhsuk-heading-m nhsuk-u-margin-top-7">{readOnlyHeading}</h2>
        <InsetText text={readOnlyIntro} />
        <dl className="nhsuk-summary-list">
          {readOnlyRows.map((row) => (
            <div key={row.label} className="nhsuk-summary-list__row">
              <dt className="nhsuk-summary-list__key">{row.label}</dt>
              <dd className="nhsuk-summary-list__value">{row.value}</dd>
            </div>
          ))}
        </dl>

        {viewHref ? (
          <p className="nhsuk-u-margin-top-4">
            <a className="nhsuk-link" href={viewHref} target="_blank" rel="noopener noreferrer">
              Preview changes
            </a>
          </p>
        ) : null}

        <div className="nhsuk-button-group nhsuk-u-margin-top-7">
          <Button variant="brand" type="submit" text="Submit changes" />
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              saveDraft('pages', pageId, trimmed())
              router.push(PORTAL_PATHS.published)
            }}
            text="Save and exit"
          />
          <Button type="button" variant="secondary" onClick={() => router.push(PORTAL_PATHS.published)} text="Cancel and exit" />
        </div>
      </form>
    </>
  )
}
