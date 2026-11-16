// Markup from nhsuk-frontend 10.7.2 components/skip-link/template.njk
// and the default fixture.

export function SkipLink({
  href = '#maincontent',
  text = 'Skip to main content',
}: {
  href?: string
  text?: string
}) {
  return (
    <a className="nhsuk-skip-link" data-module="nhsuk-skip-link" href={href}>
      {text}
    </a>
  )
}
