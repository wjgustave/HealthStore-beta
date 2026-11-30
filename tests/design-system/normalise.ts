// Collapse whitespace the Nunjucks fixtures insert, and treat React's
// attribute order and entity spelling the same as the template's.
export function normaliseHtml(html: string): string {
  const flattened = html
    .replace(/<link\b[^>]*rel="preload"[^>]*>/gi, '')
    .replace(/\s+/g, ' ')
    .replace(/>\s+/g, '>')
    .replace(/\s+</g, '<')
    .replace(/ (hidden|disabled|checked)=""/g, ' $1')
    .replace(/ data-nosnippet="true"/g, ' data-nosnippet')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/><\/path>/g, '/>')
    .replace(/<(input|img|br|hr|meta|link|source|area|col|wbr)\b([^>]*)\/>/gi, '<$1$2>')
    .trim()

  return flattened.replace(/<([a-z0-9-]+)([^>]*?)(\/?)>/gi, (_match, tag, attrs, slash) => {
    const parts = attrs.trim().match(/[^\s=]+(?:=(?:"[^"]*"|'[^']*'))?/g)
    if (!parts || parts.length < 2) return `<${tag}${attrs ? ` ${attrs.trim()}` : ''}${slash}>`
    const named = parts.map((part) => {
      const eq = part.indexOf('=')
      if (eq === -1) return part.toLowerCase()
      return `${part.slice(0, eq).toLowerCase()}${part.slice(eq)}`
    })
    named.sort()
    return `<${tag} ${named.join(' ')}${slash}>`
  })
}
