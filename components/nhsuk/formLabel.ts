// Shared label markup from the NHS input and password-input templates.
// A label with a heading and a size is the page heading. A text label is not.

export type FieldLabel = string | { text?: string; heading?: string; size?: string }

export function labelText(label: FieldLabel | undefined): string | undefined {
  if (!label) return undefined
  if (typeof label === 'string') return label
  return label.heading || label.text
}

export function labelIsHeading(label: FieldLabel | undefined): boolean {
  return typeof label === 'object' && Boolean(label?.heading)
}

export function labelSize(label: FieldLabel | undefined): string | undefined {
  return typeof label === 'object' ? label.size : undefined
}
