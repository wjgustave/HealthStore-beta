// Markup from nhsuk-frontend 10.7.2 components/error-message/template.njk.

export function ErrorMessage({ text, id }: { text: string; id?: string }) {
  return (
    <span className="nhsuk-error-message" id={id}>
      <span className="nhsuk-u-visually-hidden">Error: </span>
      {text}
    </span>
  )
}
