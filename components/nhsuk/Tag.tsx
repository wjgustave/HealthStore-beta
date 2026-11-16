// Markup from nhsuk-frontend 10.7.2 components/tag/template.njk.

const COLOURS = ['white', 'grey', 'green', 'aqua-green', 'blue', 'purple', 'pink', 'red', 'orange', 'yellow'] as const

export function Tag({
  text,
  colour,
  classes,
}: {
  text: string
  colour?: (typeof COLOURS)[number]
  classes?: string
}) {
  const colourClass = colour && COLOURS.includes(colour) ? ` nhsuk-tag--${colour}` : ''
  const extra = classes ? ` ${classes}` : ''
  return <strong className={`nhsuk-tag${colourClass}${extra}`}>{text}</strong>
}
