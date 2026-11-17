// Markup from nhsuk-frontend 10.7.2 components/hint/template.njk.

export function Hint({ text, html, id }: { text?: string; html?: string; id?: string }) {
  if (html) return <div className="nhsuk-hint" id={id} dangerouslySetInnerHTML={{ __html: html }} />
  return (
    <div className="nhsuk-hint" id={id}>
      {text}
    </div>
  )
}
