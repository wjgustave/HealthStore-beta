// Series colours for the chart exceptions. Each tone maps to app- classes in
// app/styles/app.scss, so no component sets a colour value itself.

export type ChartTone =
  | 'blue'
  | 'dark-blue'
  | 'blue-tint'
  | 'pale-blue'
  | 'green'
  | 'aqua-green'
  | 'grey'
  | 'warm-yellow'
  | 'red'

export const FILL_CLASS: Record<ChartTone, string> = {
  blue: 'app-chart__fill--blue',
  'dark-blue': 'app-chart__fill--dark-blue',
  'blue-tint': 'app-chart__fill--blue-tint',
  'pale-blue': 'app-chart__fill--pale-blue',
  green: 'app-chart__fill--green',
  'aqua-green': 'app-chart__fill--aqua-green',
  grey: 'app-chart__fill--grey',
  'warm-yellow': 'app-chart__fill--warm-yellow',
  red: 'app-chart__fill--red',
}

const TONES = Object.keys(FILL_CLASS) as ChartTone[]

/**
 * The old props took a colour string such as "var(--nhs-green)". Those custom
 * properties no longer exist, so a colour string is read for an NHS colour
 * name and mapped to the matching tone.
 */
export function toneFromColor(color: string | undefined, fallback: ChartTone): ChartTone {
  if (!color) return fallback
  const value = color.toLowerCase()
  const named = [...TONES].sort((a, b) => b.length - a.length).find((tone) => value.includes(tone))
  if (named) return named
  if (value.includes('gray')) return 'grey'
  if (value.includes('yellow')) return 'warm-yellow'
  return fallback
}
