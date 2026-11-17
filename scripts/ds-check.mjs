// Section 13 static checks for named files, or for the whole product when no file is named.
// Usage: node scripts/ds-check.mjs [file...]
// Checks: inline style objects, hex colours, px/rem/em literals in .tsx, tailwind/lucide/clsx
// imports, class names outside nhsuk-/govuk-/app-/autocomplete__, and nhsuk-/govuk- classes
// that exist in neither the compiled CSS nor the package templates.
// components/exceptions may set data-driven inline styles. The AI advisor and archive are excluded.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import * as sass from 'sass'

const root = process.cwd()
const compile = (file) =>
  sass.compile(join(root, file), { loadPaths: [join(root, 'node_modules')], style: 'compressed' }).css
const css = `${compile('app/styles/nhsuk.scss')}\n${compile('app/styles/govuk.scss')}\n${compile('app/styles/app.scss')}`

function walk(dir, test, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path, test, out)
    else if (test(name)) out.push(path)
  }
  return out
}

const packageText = [
  ...walk(join(root, 'node_modules/nhsuk-frontend/dist/nhsuk'), (n) => /\.(njk|json|scss)$/.test(n)),
  ...walk(join(root, 'node_modules/govuk-frontend/dist/govuk'), (n) => /\.(njk|json|scss)$/.test(n)),
]
  .map((file) => readFileSync(file, 'utf8'))
  .join('\n')

const excluded = [
  /^components\/ai\//,
  /^lib\/ai\//,
  /^lib\/aiAdvisor\.ts$/,
  /^app\/api\/ai/,
  /^archive\//,
  /^components\/ui\/Modal\.tsx$/,
  /^components\/ui\/Button\.tsx$/,
]

const named = process.argv.slice(2)
const files = (
  named.length
    ? named
    : [
        ...walk(join(root, 'app'), (n) => /\.tsx?$/.test(n)),
        ...walk(join(root, 'components'), (n) => /\.tsx?$/.test(n)),
        ...walk(join(root, 'lib'), (n) => /\.tsx?$/.test(n)),
      ].map((file) => relative(root, file))
).filter((file) => !excluded.some((pattern) => pattern.test(file)) && !/__tests__/.test(file))

let failing = 0
for (const file of files) {
  const source = readFileSync(join(root, file), 'utf8')
  const exception = file.startsWith('components/exceptions/')
  const problems = []
  if (!exception && source.includes('style={{')) problems.push('inline style object')
  const hex = source.replace(/#maincontent/g, '').match(/#[0-9a-fA-F]{3,8}\b/g)
  if (hex) problems.push(`hex colour ${[...new Set(hex)].join(' ')}`)
  const lengths = file.endsWith('.tsx') ? source.match(/\b\d+(?:\.\d+)?(px|rem|em)\b/g) : null
  if (lengths) problems.push(`length literal ${[...new Set(lengths)].join(' ')}`)
  if (/from ['"](tailwindcss|lucide-react|clsx)['"]/.test(source)) problems.push('tailwind, lucide-react or clsx import')
  for (const match of source.matchAll(/className=(?:"([^"]+)"|'([^']+)'|\{`([^`]+)`\})/g)) {
    for (const token of (match[1] ?? match[2] ?? match[3]).split(/\s+/)) {
      if (!token || /[${}?:'"]/.test(token)) continue
      if (!/^(nhsuk-|govuk-|app-|autocomplete__)/.test(token)) problems.push(`class ${token}`)
    }
  }
  for (const match of source.matchAll(/["'`]([^"'`]*\b(?:nhsuk|govuk|app)-[^"'`]*)["'`]/g)) {
    if (!/^[a-z0-9_\s${}-]+$/.test(match[1])) continue
    for (const token of match[1].split(/\s+/)) {
      if (!/^(?:nhsuk|govuk|app)-[A-Za-z0-9_-]+$/.test(token)) continue
      if (token.endsWith('-frontend') || token === 'govuk-components') continue
      if (!css.includes(`.${token}`) && !packageText.includes(token)) problems.push(`unknown class ${token}`)
    }
  }
  const unique = [...new Set(problems)]
  if (unique.length > 0) {
    failing += 1
    console.log(`${file}\n  ${unique.join('\n  ')}`)
  }
}

console.log(failing ? `\n${failing} of ${files.length} files have problems` : `clean (${files.length} files)`)
process.exit(failing ? 1 : 0)
