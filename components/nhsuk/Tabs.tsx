// Markup from nhsuk-frontend 10.7.2 components/tabs/template.njk.

type TabItem = { label?: { text?: string } | string; panel?: { html?: string } | string }

function labelText(label: TabItem['label']) {
  if (!label) return undefined
  return typeof label === 'string' ? label : label.text
}

function panelHtml(panel: TabItem['panel']) {
  if (!panel) return undefined
  return typeof panel === 'string' ? panel : panel.html
}

export function Tabs({ idPrefix = 'tabs', items = [] }: { idPrefix?: string; items?: TabItem[] }) {
  return (
    <div className="nhsuk-tabs" data-module="nhsuk-tabs">
      <h2 className="nhsuk-tabs__heading">Contents</h2>
      <ul className="nhsuk-tabs__list">
        {items.map((item, index) => (
          <li className={['nhsuk-tabs__list-item', index === 0 ? 'nhsuk-tabs__list-item--selected' : ''].filter(Boolean).join(' ')} key={labelText(item.label) || index}>
            <a className="nhsuk-tabs__tab" href={`#${idPrefix}-${index + 1}`}>
              {labelText(item.label)}
            </a>
          </li>
        ))}
      </ul>
      {items.map((item, index) => {
        const html = panelHtml(item.panel)
        const className = ['nhsuk-tabs__panel', index > 0 ? 'nhsuk-tabs__panel--hidden' : ''].filter(Boolean).join(' ')
        return html ? (
          <div className={className} id={`${idPrefix}-${index + 1}`} key={index} dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <div className={className} id={`${idPrefix}-${index + 1}`} key={index} />
        )
      })}
    </div>
  )
}
