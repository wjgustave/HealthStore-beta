import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import BeforeAfterImpact from '@/components/exceptions/charts/BeforeAfterImpact'
import HorizontalBarChart from '@/components/exceptions/charts/HorizontalBarChart'
import PathwayDiagram, { pathwayText } from '@/components/exceptions/PathwayDiagram'
import ProductVideos from '@/components/exceptions/ProductVideos'

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? files(path) : [path]
  })
}

describe('chart exceptions', () => {
  it('keeps bar labels and values as text and hides the tracks', () => {
    const html = renderToStaticMarkup(
      <HorizontalBarChart ariaLabel="Admissions" rows={[{ label: 'Admissions', value: 40, displayValue: '40%' }]} maxValue={50} />,
    )
    expect(html).toContain('<span class="app-chart__label">Admissions</span>')
    expect(html).toContain('<span class="app-chart__value">40%</span>')
    expect(html).toContain('class="app-chart__track" aria-hidden="true"')
  })

  it('names the track as an image when the row text is left out', () => {
    const html = renderToStaticMarkup(
      <HorizontalBarChart ariaLabel="Admissions 40%" rows={[{ label: 'Admissions', value: 40 }]} showRowText={false} />,
    )
    expect(html).toContain('role="img"')
    expect(html).toContain('aria-label="Admissions 40%"')
  })

  it('gives every before and after chart a table equivalent', () => {
    for (const variant of ['paired', 'cut', 'delta', 'tiles'] as const) {
      const html = renderToStaticMarkup(
        <BeforeAfterImpact
          variant={variant}
          title="GP appointments"
          todayLabel="Today"
          todayValue={1200}
          withLabel="With myCOPD"
          withValue={900}
          delta={300}
          deltaLabel="appointments avoided"
        />,
      )
      expect(html).toContain('<caption class="nhsuk-table__caption nhsuk-table__caption--s">GP appointments</caption>')
      expect(html).toContain('1,200')
      expect(html).toContain('900')
      expect(html).toContain('300')
    }
  })
})

describe('pathway exception', () => {
  const current = [
    { id: 'a', label: 'GP review' },
    { id: 'b', label: 'Hospital admission' },
  ]
  const future = [
    { id: 'c', label: 'App check-in', change: 'added' as const },
    { id: 'd', label: 'GP review', change: 'changed' as const },
  ]

  it('renders steps as ordered lists with a text version', () => {
    const html = renderToStaticMarkup(<PathwayDiagram productName="myCOPD" currentSteps={current} futureSteps={future} />)
    expect(html.match(/<ol class="app-pathway__steps"/g)).toHaveLength(2)
    expect(html).toContain('Text-only pathway description')
    expect(html).toContain('<strong class="nhsuk-tag nhsuk-tag--green app-pathway__tag">New</strong>')
  })

  it('describes changes in words', () => {
    expect(pathwayText(future)).toBe('App check-in (new), then GP review (changed)')
  })
})

describe('video exception', () => {
  it('titles each embed and links to the video', () => {
    const html = renderToStaticMarkup(
      <ProductVideos videos={[{ youtube_url: 'https://www.youtube.com/watch?v=abcdefghijk', title: 'Getting started' }]} />,
    )
    expect(html).toContain('title="Getting started"')
    expect(html).toContain('href="https://www.youtube.com/watch?v=abcdefghijk"')
  })
})

describe('exception source', () => {
  it('sets only widths inline and no colour values', () => {
    for (const file of files('components/exceptions').filter((f) => f.endsWith('.tsx'))) {
      const source = readFileSync(file, 'utf8')
      expect(source, file).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
      for (const match of source.matchAll(/style=\{\{([^}]*)\}\}/g)) {
        expect(match[1].trim(), file).toMatch(/^width:/)
      }
    }
  })
})
