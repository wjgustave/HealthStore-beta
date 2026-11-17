'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { initAll } from 'nhsuk-frontend'
import { ErrorSummary } from '@/components/eoi/journey/shared'
import type { FieldError } from '@/components/eoi/journey/EoiJourneyProvider'
import { Button } from '@/components/nhsuk/Button'
import { Input } from '@/components/nhsuk/Input'
import { PasswordInput } from '@/components/nhsuk/PasswordInput'
import { PORTAL_BASE_PATH, PORTAL_PATHS } from '@/lib/supplierPortal'
import { useSupplierPortal } from './useSupplierPortal'

/** Demo credentials for Brandson Sanderson (sample Aurora Health contact). Any values still work. */
const DEMO_EMAIL = 'brandson.sanderson@aurora-health.example'
const DEMO_PASSWORD = 'Password1!'

/**
 * Supplier sign in. [Provenance: NHS]
 *
 * Prototype: any email address and password are accepted. Validation only
 * checks the fields are filled in (NHS error summary plus inline errors).
 * Fields are prefilled with the sample supplier contact for demos.
 */
export default function SupplierSignInForm() {
  const router = useRouter()
  const params = useSearchParams()
  const { hydrated, signedIn, signIn } = useSupplierPortal()
  const [email, setEmail] = useState(DEMO_EMAIL)
  const [password, setPassword] = useState(DEMO_PASSWORD)
  const [errors, setErrors] = useState<FieldError[]>([])
  const [passwordReady, setPasswordReady] = useState(false)

  useEffect(() => {
    setPasswordReady(true)
  }, [])

  useEffect(() => {
    if (passwordReady) initAll()
  }, [passwordReady])

  const nextParam = params.get('next') ?? ''
  const next = nextParam.startsWith(PORTAL_BASE_PATH) && nextParam !== PORTAL_PATHS.signIn ? nextParam : PORTAL_PATHS.dashboard

  useEffect(() => {
    if (hydrated && signedIn) router.replace(next)
  }, [hydrated, signedIn, next, router])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const found: FieldError[] = []
    if (!email.trim()) found.push({ field: 'email', message: 'Enter your email address' })
    if (!password) found.push({ field: 'password', message: 'Enter your password' })
    setErrors(found)
    if (found.length > 0) return
    signIn(email.trim())
  }

  const errorFor = (field: string) => errors.find((er) => er.field === field)?.message

  return (
    <>
      <div className="nhsuk-grid-row">
        <div className="nhsuk-grid-column-two-thirds">
          <ErrorSummary errors={errors} />
          <h1 className="nhsuk-heading-xl">Sign in to the Supplier portal</h1>
          <p className="nhsuk-body-m">
            Use the email address and password the NHS HealthStore team sent you. This prototype accepts any email address
            and password.
          </p>
          <form noValidate onSubmit={handleSubmit}>
            <Input
              id="email"
              name="email"
              type="email"
              label="Email address"
              value={email}
              autoComplete="email"
              spellcheck={false}
              width={20}
              errorMessage={errorFor('email') ? { text: errorFor('email') } : undefined}
              onChange={setEmail}
            />
            {passwordReady ? (
              <PasswordInput
                id="password"
                name="password"
                label="Password"
                value={password}
                errorMessage={errorFor('password') ? { text: errorFor('password') } : undefined}
                onChange={setPassword}
              />
            ) : (
              <div className="nhsuk-form-group">
                <label className="nhsuk-label" htmlFor="password">
                  Password
                </label>
                <input
                  className="nhsuk-input"
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  autoComplete="current-password"
                  spellCheck={false}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
            )}
            <Button variant="brand" type="submit" text="Sign in" />
          </form>
        </div>
      </div>
    </>
  )
}
