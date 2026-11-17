'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'

/**
 * Page-level messages. Success and information use the NHS notification banner.
 * The dismiss button is the recorded exception D5: neither design system ships one.
 * The banner stays until it is dismissed or the route changes. It is not on a timer.
 * Form errors stay on the error summary and are not sent here.
 */
export type ToastType = 'success' | 'error' | 'info'

export type ToastAction = { label: string; onClick: () => void }

type ToastOptions = { action?: ToastAction }

type ToastItem = { id: number; type: ToastType; message: string; action?: ToastAction }

type ToastApi = {
  success: (message: string, options?: ToastOptions) => void
  error: (message: string, options?: ToastOptions) => void
  info: (message: string, options?: ToastOptions) => void
  dismiss: (id: number) => void
}

const ToastContext = createContext<ToastApi | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const idRef = useRef(0)
  const pathname = usePathname()

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
    const heading = document.querySelector('h1')
    if (heading instanceof HTMLElement) {
      heading.tabIndex = -1
      heading.focus()
    }
  }, [])

  const push = useCallback((type: ToastType, message: string, action?: ToastAction) => {
    const id = (idRef.current += 1)
    setToasts((prev) => [...prev, { id, type, message, action }])
  }, [])

  useEffect(() => {
    setToasts([])
  }, [pathname])

  const api = useMemo<ToastApi>(
    () => ({
      success: (message, options) => push('success', message, options?.action),
      error: (message, options) => push('error', message, options?.action),
      info: (message, options) => push('info', message, options?.action),
      dismiss,
    }),
    [push, dismiss],
  )

  return (
    <ToastContext.Provider value={api}>
      {children}
      <BannerList toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return ctx
}

function BannerList({ toasts, onDismiss }: { toasts: ToastItem[]; onDismiss: (id: number) => void }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted || toasts.length === 0) return null
  const main = document.getElementById('maincontent')
  const banners = toasts.map((toast) => <MessageBanner key={toast.id} toast={toast} onDismiss={onDismiss} />)
  if (!main) return <>{banners}</>
  return createPortal(<>{banners}</>, main)
}

function MessageBanner({ toast, onDismiss }: { toast: ToastItem; onDismiss: (id: number) => void }) {
  const titleId = `notification-banner-title-${toast.id}`
  const success = toast.type === 'success'
  return (
    <div
      className={success ? 'nhsuk-notification-banner nhsuk-notification-banner--success' : 'nhsuk-notification-banner'}
      data-module="nhsuk-notification-banner"
      role={success ? 'alert' : 'region'}
      aria-labelledby={titleId}
    >
      <div className="nhsuk-notification-banner__header">
        <h2 className="nhsuk-notification-banner__title" id={titleId}>
          {success ? 'Success' : 'Important'}
        </h2>
      </div>
      <div className="nhsuk-notification-banner__content">
        <p className="nhsuk-notification-banner__heading">{toast.message}</p>
        {toast.action ? (
          <button
            type="button"
            className="nhsuk-button nhsuk-button--secondary nhsuk-button--small"
            onClick={() => {
              toast.action?.onClick()
              onDismiss(toast.id)
            }}
          >
            {toast.action.label}
          </button>
        ) : null}
        <button
          type="button"
          className="nhsuk-button nhsuk-button--secondary nhsuk-button--small"
          onClick={() => onDismiss(toast.id)}
        >
          Dismiss this message
        </button>
      </div>
    </div>
  )
}
