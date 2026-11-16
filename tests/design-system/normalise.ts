// Collapse whitespace the Nunjucks fixtures insert, and treat React's
// hidden="" the same as the template's hidden.
export function normaliseHtml(html: string): string {
  return html
    .replace(/\s+/g, ' ')
    .replace(/>\s+/g, '>')
    .replace(/\s+</g, '<')
    .replace(/ hidden=""/g, ' hidden')
    .replace(/><\/path>/g, '/>')
    .trim()
}
