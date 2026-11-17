// Markup from nhsuk-frontend 10.7.2 components/button/template.njk.
// Main actions use variant "brand" (D1), which adds nhsuk-button--brand.

export type ButtonProps = {
  text?: string
  html?: string
  variant?: 'brand' | 'login' | 'reverse' | 'secondary' | 'secondary-solid' | 'warning'
  type?: 'button' | 'submit' | 'reset'
  href?: string
  name?: string
  value?: string
  disabled?: boolean
  classes?: string
  id?: string
  onClick?: () => void
}

export function Button({
  text,
  html,
  variant,
  type = 'submit',
  href,
  name,
  value,
  disabled,
  classes,
  id,
  onClick,
}: ButtonProps) {
  const className = ['nhsuk-button', variant ? `nhsuk-button--${variant}` : '', classes]
    .filter(Boolean)
    .join(' ')
  const label = html ? <span dangerouslySetInnerHTML={{ __html: html }} /> : text

  if (href) {
    return (
      <a className={className} href={href} id={id}>
        {label}
      </a>
    )
  }

  return (
    <button
      className={className}
      id={id}
      data-module="nhsuk-button"
      type={type}
      name={name}
      value={value}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
