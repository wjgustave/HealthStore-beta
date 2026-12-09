'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { usePathname } from 'next/navigation'
import type { App } from '@/lib/data'
import { canAddToSelection, MAX_COMPARE, sanitizeIdsForCompare } from '@/lib/compareConditions'

const LS_KEY = 'healthstore-compare-basket'

function readStoredIds(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

function resolveApps(ids: string[], allApps: App[]): App[] {
  return ids.map(i => allApps.find(a => a.id === i)).filter(Boolean) as App[]
}

/** Why a product cannot be added: the tool is in use for another condition, or all slots are in use. */
export type CompareBlock = 'condition' | 'full' | null

type CompareBasketContextValue = {
  ids: string[]
  count: number
  toggle: (id: string) => void
  remove: (id: string) => void
  clear: () => void
  addBlock: (id: string) => CompareBlock
  isInBasket: (id: string) => boolean
  setFromUrlIds: (ids: string[]) => void
  /** Reads a message out to screen readers through the shared status region. */
  announce: (message: string) => void
}

const CompareBasketContext = createContext<CompareBasketContextValue | null>(null)

export function CompareBasketProvider({
  allApps,
  children,
}: {
  allApps: App[]
  children: React.ReactNode
}) {
  const [ids, setIds] = useState<string[]>([])
  const [announcement, setAnnouncement] = useState('')
  const pathname = usePathname()

  useEffect(() => {
    setAnnouncement('')
  }, [pathname])

  useEffect(() => {
    const stored = readStoredIds()
    if (stored.length > 0) {
      setIds(sanitizeIdsForCompare(stored, allApps))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one-time hydrate from localStorage
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(ids))
    } catch {
      /* ignore quota / private mode */
    }
  }, [ids])

  const isInBasket = useCallback((id: string) => ids.includes(id), [ids])

  const addBlock = useCallback(
    (id: string): CompareBlock => {
      if (ids.includes(id)) return null
      const app = allApps.find(a => a.id === id)
      const selectedApps = resolveApps(ids, allApps)
      if (app && selectedApps.length > 0 && !canAddToSelection(selectedApps, app)) return 'condition'
      if (ids.length >= MAX_COMPARE) return 'full'
      return null
    },
    [ids, allApps],
  )

  const toggle = useCallback(
    (id: string) => {
      if (ids.includes(id)) {
        setIds(prev => prev.filter(x => x !== id))
        return
      }
      if (addBlock(id) || !allApps.some(a => a.id === id)) return
      setIds(prev => (prev.includes(id) || prev.length >= MAX_COMPARE ? prev : [...prev, id]))
    },
    [ids, allApps, addBlock],
  )

  const remove = useCallback((id: string) => {
    setIds(prev => prev.filter(x => x !== id))
  }, [])

  const clear = useCallback(() => {
    setIds([])
  }, [])

  const setFromUrlIds = useCallback(
    (next: string[]) => {
      setIds(sanitizeIdsForCompare(next, allApps))
    },
    [allApps],
  )

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      toggle,
      remove,
      clear,
      addBlock,
      isInBasket,
      setFromUrlIds,
      announce: setAnnouncement,
    }),
    [
      ids,
      toggle,
      remove,
      clear,
      addBlock,
      isInBasket,
      setFromUrlIds,
    ],
  )

  return (
    <CompareBasketContext.Provider value={value}>
      {children}
      <div className="nhsuk-u-visually-hidden" role="status">
        {announcement}
      </div>
    </CompareBasketContext.Provider>
  )
}

export function useCompareBasket() {
  const ctx = useContext(CompareBasketContext)
  if (!ctx) {
    throw new Error('useCompareBasket must be used within CompareBasketProvider')
  }
  return ctx
}
