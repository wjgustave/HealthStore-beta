'use client'

import { useState } from 'react'
import { useEoi } from '@/components/EoiProvider'
import { Button } from '@/components/nhsuk/Button'
import { ErrorSummary } from '@/components/nhsuk/ErrorSummary'
import { Panel } from '@/components/nhsuk/Panel'

export function ClearEoiForm() {
  const { refresh } = useEoi()
  const [status, setStatus] = useState<'ready' | 'working' | 'cleared' | 'failed'>('ready')
  const [message, setMessage] = useState('')

  async function clearRecord() {
    if (status === 'working') return
    setStatus('working')
    setMessage('')
    try {
      const res = await fetch('/api/express-interest', { method: 'DELETE' })
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string }
        throw new Error(data.error || 'The server returned an error. Please try again.')
      }
      await refresh()
      setStatus('cleared')
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('failed')
    }
  }

  if (status === 'cleared') {
    return (
      <>
        <Panel heading="Data cleared" text="EOI record has been permanently deleted for your organisation." />
        <Button href="/manage-data" variant="brand" text="Done" />
      </>
    )
  }

  return (
    <>
      {status === 'failed' ? (
        <ErrorSummary heading="Could not clear data" errorList={[{ text: message, href: '#clear-eoi' }]} />
      ) : null}
      <h1 className="nhsuk-heading-l">Clear EOI record?</h1>
      <p>
        This will permanently delete <strong>eoi record</strong> for your entire organisation. This action cannot be undone.
      </p>
      {status === 'working' ? <p role="status">Clearing data…</p> : null}
      <Button id="clear-eoi" type="button" variant="warning" text="Yes, clear data" onClick={clearRecord} disabled={status === 'working'} />
      <Button href="/manage-data" variant="secondary" text="Cancel" />
    </>
  )
}
