// Markup from nhsuk-frontend 10.7.2 components/inset-text/template.njk.

export function InsetText({ text, html }: { text?: string; html?: string }) {
  return (
    <div className="nhsuk-inset-text">
      <span className="nhsuk-u-visually-hidden">Information: </span>
      {html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <p>{text}</p>}
    </div>
  )
}
