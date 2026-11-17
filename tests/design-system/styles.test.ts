import { spawnSync } from 'node:child_process'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import * as sass from 'sass'
import { describe, expect, it } from 'vitest'

const root = process.cwd()

function compile(file: string) {
  return sass.compile(join(root, file), { loadPaths: [join(root, 'node_modules')], style: 'expanded' }).css
}

function sourceFiles(dir: string): string[] {
  const found: string[] = []
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) found.push(...sourceFiles(path))
    else if (/\.(tsx|ts|scss|njk|json)$/.test(name)) found.push(path)
  }
  return found
}

const layerRoots = [
  'components/nhsuk',
  'components/govuk',
  'components/app',
  'app/layout.tsx',
  'app/styles/app.scss',
].map((path) => join(root, path))

describe('Phase 1 stylesheets', () => {
  it('compiles GOV.UK CSS without the brand blue, focus yellow or Transport font', () => {
    const css = compile('app/styles/govuk.scss').toLowerCase()
    expect(css).not.toContain('#1d70b8')
    expect(css).not.toContain('#ffdd00')
    expect(css).not.toContain('gds transport')
  })

  it('keeps #0b0c0c only where exception E1 allows it', () => {
    // Accepted in docs/migration/EXCEPTIONS.md. The palette is not !default.
    const css = compile('app/styles/govuk.scss').toLowerCase()
    expect(css).toContain('.govuk-button--secondary')
    expect(css).toContain('.govuk-tag--grey')
    expect(css).toContain('.govuk-accordion__show-all:hover')
    const outside = css
      .split('}')
      .filter((rule) => rule.includes('#0b0c0c'))
      .filter(
        (rule) =>
          !rule.includes('govuk-button--secondary') &&
          !rule.includes('govuk-tag--grey') &&
          !rule.includes('govuk-accordion__'),
      )
    expect(outside).toEqual([])
  })

  it('finds every design-system class used by the new shell in the compiled CSS', () => {
    const css = `${compile('app/styles/nhsuk.scss')}\n${compile('app/styles/govuk.scss')}`
    const classes = new Set<string>()
    for (const file of sourceFiles(join(root, 'components/nhsuk')).concat(
      sourceFiles(join(root, 'components/govuk')),
      sourceFiles(join(root, 'components/app')),
    )) {
      const source = readFileSync(file, 'utf8')
      for (const match of source.matchAll(/["'`]([^"'`]*(?:nhsuk|govuk)-[^"'`]*)["'`]/g)) {
        for (const token of match[1].split(/\s+/)) {
          if (!/^(?:nhsuk|govuk)-[A-Za-z0-9_-]+$/.test(token)) continue
          if (token.endsWith('-frontend') || token === 'govuk-components') continue
          classes.add(token)
        }
      }
    }
    const packageText = [
      join(root, 'node_modules/nhsuk-frontend/dist/nhsuk'),
      join(root, 'node_modules/govuk-frontend/dist/govuk'),
    ]
      .flatMap((dir) => sourceFiles(dir).filter((file) => /\.(njk|json|scss)$/.test(file)))
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n')
    const missing = [...classes].filter(
      (name) => !css.includes(`.${name}`) && !packageText.includes(name),
    )
    expect(missing).toEqual([])
  })
})

describe('forbidden patterns in the new layer', () => {
  const files = layerRoots.flatMap((path) => (statSync(path).isDirectory() ? sourceFiles(path) : [path]))

  it('keeps app.scss free of design-system selectors, hex colours and raw lengths', () => {
    const scss = readFileSync(join(root, 'app/styles/app.scss'), 'utf8')
    expect(scss).not.toMatch(/\.nhsuk-|\.govuk-/)
    expect(scss).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
    expect(scss).not.toMatch(/\d+(px|rem|em)\b/)
  })

  it('keeps the new shell free of the patterns in section 13', () => {
    const problems: string[] = []
    for (const file of files) {
      if (file.endsWith('app.scss')) continue
      const source = readFileSync(file, 'utf8')
      const relative = file.slice(root.length + 1)
      if (source.includes('style={{')) problems.push(`${relative} has style={{`)
      if (/#[0-9a-fA-F]{3,8}\b/.test(source)) problems.push(`${relative} has a hex colour`)
      if (/\d+(px|rem|em)\b/.test(source)) problems.push(`${relative} has a length literal`)
      if (/from ['"](tailwindcss|lucide-react|clsx)['"]/.test(source)) {
        problems.push(`${relative} imports tailwindcss, lucide-react or clsx`)
      }
      for (const match of source.matchAll(/className=(?:"([^"]+)"|'([^']+)'|\{`([^`]+)`\})/g)) {
        const value = match[1] ?? match[2] ?? match[3]
        for (const token of value.split(/\s+/)) {
          if (!token || token.includes('${')) continue
          const allowed =
            token.startsWith('nhsuk-') ||
            token.startsWith('govuk-') ||
            token.startsWith('app-') ||
            token.startsWith('autocomplete__')
          if (!allowed) problems.push(`${relative} class ${token}`)
        }
      }
    }
    expect(problems).toEqual([])
  })

  it('passes the section 13 checks across app, components and lib', () => {
    const result = spawnSync(process.execPath, ['scripts/ds-check.mjs'], { cwd: root, encoding: 'utf8' })
    expect(result.stdout).toMatch(/^clean \(\d+ files\)/m)
    expect(result.status).toBe(0)
  }, 30000)
})
