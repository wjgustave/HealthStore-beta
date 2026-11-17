'use client'

import { useEffect, useRef } from 'react'
import 'accessible-autocomplete/dist/accessible-autocomplete.min.css'
import type accessibleAutocomplete from 'accessible-autocomplete'
import { COUNTRY_NAMES, searchCountries } from '@/lib/countries'

/** The package's select enhancer, missing from the local type declaration. */
type EnhanceSelect = {
  enhanceSelectElement: (
    options: Omit<Parameters<typeof accessibleAutocomplete>[0], 'element'> & { selectElement: HTMLSelectElement },
  ) => void
}

/**
 * Country autocomplete. [Provenance: GOV.UK country and territory autocomplete]
 * https://github.com/alphagov/govuk-country-and-territory-autocomplete
 *
 * An NHS select of countries, enhanced by alphagov/accessible-autocomplete
 * (`enhanceSelectElement`), searching countries only with the register's
 * synonyms. Without JavaScript the select works on its own. The input is
 * uncontrolled: `value` seeds it when it mounts (or `id` changes), so remount
 * (change `key`) to replace the value from outside.
 */
export function CountryAutocomplete({
  id,
  value,
  onChange,
  error,
  autoFocus,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  error?: boolean
  /** Focus the input once it has mounted, e.g. after "Add another country". */
  autoFocus?: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const selectRef = useRef<HTMLSelectElement>(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const valueRef = useRef(value)
  valueRef.current = value
  const focusOnMount = useRef(autoFocus)

  useEffect(() => {
    const container = containerRef.current
    const select = selectRef.current
    if (!container || !select) return
    let cancelled = false
    let input: HTMLInputElement | null = null
    let enhanced: Element | null = null
    const handleInput = (e: Event) => onChangeRef.current((e.target as HTMLInputElement).value)

    import('accessible-autocomplete').then(({ default: accessibleAutocomplete }) => {
      if (cancelled) return
      const { enhanceSelectElement } = accessibleAutocomplete as unknown as EnhanceSelect
      enhanceSelectElement({
        selectElement: select,
        id,
        defaultValue: valueRef.current,
        source: (query: string, populate: (results: string[]) => void) => populate(searchCountries(query)),
        minLength: 2,
        autoselect: true,
        displayMenu: 'overlay',
        dropdownArrow: () => '',
        tNoResults: () => 'No countries found',
        onConfirm: (confirmed: string | undefined) => {
          if (!confirmed) return
          const option = Array.from(select.options).find((o) => o.value === confirmed)
          if (option) option.selected = true
          onChangeRef.current(confirmed)
        },
      })
      enhanced = select.previousElementSibling
      input = container.querySelector('input.autocomplete__input')
      input?.addEventListener('input', handleInput)
      if (focusOnMount.current) input?.focus()
      focusOnMount.current = false
    })

    return () => {
      cancelled = true
      input?.removeEventListener('input', handleInput)
      enhanced?.remove()
      select.removeAttribute('style')
      select.id = id
    }
  }, [id])

  const options = value && !COUNTRY_NAMES.includes(value) ? [value, ...COUNTRY_NAMES] : COUNTRY_NAMES

  return (
    <div ref={containerRef}>
      <select
        ref={selectRef}
        className={`nhsuk-select${error ? ' nhsuk-select--error' : ''}`}
        id={id}
        name={id}
        defaultValue={value}
      >
        <option value="" />
        {options.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </div>
  )
}
