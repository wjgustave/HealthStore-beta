'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/nhsuk/Button'
import { ErrorSummary } from '@/components/nhsuk/ErrorSummary'
import { PasswordInput } from '@/components/nhsuk/PasswordInput'
import { Page } from '@/components/app/Page'

/**
 * Site-wide password gate. The shell already provides the header, footer and main.
 * One password field. POST /api/gate sets the cookie checked in middleware.
 */
export default function GatePage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = error
      ? 'Error: This is a private prototype – NHS HealthStore'
      : 'This is a private prototype – NHS HealthStore'
  }, [error])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    if (!password.trim()) {
      setError('Enter the password')
      document.getElementById('gate-password')?.focus()
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/gate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (res.ok) {
        const next = new URLSearchParams(window.location.search).get('next') || '/'
        router.push(next)
        router.refresh()
      } else {
        setError('The password is not correct')
        document.getElementById('gate-password')?.focus()
      }
    } catch {
      setError('Unable to connect. Try again.')
      document.getElementById('gate-password')?.focus()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Page>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <h1 className="nhsuk-heading-l">This is a private prototype</h1>
          <p>NHS HealthStore is in private testing. Enter the password you have been given to continue.</p>

          {error ? (
            <ErrorSummary
              heading="There is a problem"
              errorList={[{ text: error, href: '#gate-password' }]}
            />
          ) : null}

          <form onSubmit={handleSubmit} noValidate>
            <PasswordInput
              id="gate-password"
              name="password"
              label={{ text: 'Password' }}
              value={password}
              onChange={setPassword}
              autoFocus
              errorMessage={error ? { text: error } : undefined}
            />
            <Button variant="brand" type="submit" disabled={loading} text={loading ? 'Checking…' : 'Continue'} />
          </form>

          <p>Prototype based on publicly available information. Illustrative data only — not a live NHS service.</p>
        </div>
      </div>
    </Page>
  )
}
