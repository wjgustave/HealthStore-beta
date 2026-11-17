import type { ReactNode } from 'react'
import type {
  CommissioningSnapshotCard,
  FundingSnapshotCard,
  InteropSnapshotItem,
  RegulationSnapshotPill,
} from '@/lib/commissioningSnapshot'
import { PdpWhereLiveSegment, hasWhereLiveSummary } from '@/components/PdpWhereLive'
import type { WhereLiveApp } from '@/lib/whereLiveSummary'

const INTEGRATION_READY_KEYS = ['fhir', 'emis'] as const

function interopItemsInOrder(items: InteropSnapshotItem[], keys: readonly string[]): InteropSnapshotItem[] {
  return keys.flatMap(k => {
    const item = items.find(i => i.key === k)
    return item && item.integrated === true ? [item] : []
  })
}

function SnapshotTextList({ items }: { items: string[] }) {
  if (items.length === 0) return null
  return (
    <p className="nhsuk-body-s nhsuk-u-margin-bottom-0">
      {items.join(' · ')}
    </p>
  )
}

/**
 * Snapshot tile on the NHS card. When `href` is set the card is an NHS
 * clickable card: the heading holds the link and the whole card is the target.
 */
function SnapshotCard({
  label,
  href,
  children,
}: {
  label: string
  href?: string
  children: ReactNode
}) {
  return (
    <div className={`nhsuk-card${href ? ' nhsuk-card--clickable' : ''}`}>
      <div className="nhsuk-card__content">
        <h2 className="nhsuk-card__heading nhsuk-heading-s">
          {href ? (
            <a className="nhsuk-card__link" href={href}>
              {label}
            </a>
          ) : (
            label
          )}
        </h2>
        {children}
      </div>
    </div>
  )
}

function governanceCard(label: string, href: string, pills: RegulationSnapshotPill[]) {
  return (
    <SnapshotCard label={label} href={href}>
      <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-0">
        {pills.map(p => p.label).join(' · ')}
      </p>
    </SnapshotCard>
  )
}

function costCard(card: Extract<CommissioningSnapshotCard, { kind: 'cost' }>) {
  if (card.modelPills.length === 0) return null

  return (
    <SnapshotCard label={card.label} href={card.href}>
      <SnapshotTextList items={card.modelPills} />
      {card.indicativeNote ? (
        <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-top-1 nhsuk-u-margin-bottom-0">
          {card.indicativeNote}
        </p>
      ) : null}
      {card.subline ? (
        <p className="nhsuk-u-margin-top-2 nhsuk-u-margin-bottom-0">
          {card.subline}
        </p>
      ) : null}
    </SnapshotCard>
  )
}

function platformCard(card: Extract<CommissioningSnapshotCard, { kind: 'platform' }>) {
  return (
    <SnapshotCard label={card.label}>
      <p className="nhsuk-body-s nhsuk-u-margin-bottom-0">
        {card.values.join(', ')}
      </p>
      {card.demoLink ? (
        <p className="nhsuk-body-s nhsuk-u-margin-top-2 nhsuk-u-margin-bottom-0">
          <a className="nhsuk-link" href={card.demoLink.href}>
            {card.demoLink.label}
          </a>
        </p>
      ) : null}
    </SnapshotCard>
  )
}

function integrationCard(card: Extract<CommissioningSnapshotCard, { kind: 'interop' }>) {
  const readyItems = interopItemsInOrder(card.items, INTEGRATION_READY_KEYS)
  if (readyItems.length === 0) return null

  return (
    <SnapshotCard label={card.label} href={card.href}>
      <SnapshotTextList items={readyItems.map(item => item.textLabel ?? item.name)} />
    </SnapshotCard>
  )
}

function gridCard(card: CommissioningSnapshotCard): ReactNode {
  switch (card.kind) {
    case 'regulation':
      return governanceCard(card.label, card.href, card.pills)
    case 'cost':
      return costCard(card)
    case 'platform':
      return platformCard(card)
    case 'interop':
      return integrationCard(card)
    default:
      return null
  }
}

function FundingCard({ card }: { card: FundingSnapshotCard }) {
  const link = card.opportunitiesLink
  return (
    <div className={`nhsuk-card${link?.href ? ' nhsuk-card--clickable' : ''}`}>
      <div className="nhsuk-card__content">
        <h2 className="nhsuk-u-visually-hidden">{card.label}</h2>
        <SnapshotTextList items={card.pills} />
        {link ? (
          <p className="nhsuk-body-s nhsuk-u-margin-top-2 nhsuk-u-margin-bottom-0">
            <a className="nhsuk-card__link" href={link.href}>
              {link.label}
            </a>
          </p>
        ) : null}
      </div>
    </div>
  )
}

/**
 * Persistent commissioning decision snapshot — platform, integration and where
 * it's live as an NHS card group; funding opportunities full-width below when
 * present. Governance and indicative cost are omitted from the PDP snapshot.
 */
export function PdpCommissioningSnapshot({
  cards,
  fundingCard,
  whereLiveApp,
  whereLiveHref,
}: {
  cards: CommissioningSnapshotCard[]
  fundingCard?: FundingSnapshotCard | null
  whereLiveApp: WhereLiveApp
  /** Deep-link target for the "Live deployments" tile; renders as a plain card when omitted. */
  whereLiveHref?: string
}) {
  const tiles: { key: string; node: ReactNode }[] = cards
    .filter(card => card.kind !== 'regulation' && card.kind !== 'cost')
    .map(card => ({ key: card.kind, node: gridCard(card) }))
    .filter(tile => tile.node != null)
  if (hasWhereLiveSummary(whereLiveApp)) {
    tiles.push({ key: 'where-live', node: <PdpWhereLiveSegment app={whereLiveApp} href={whereLiveHref} /> })
  }
  const columnClass = tiles.length % 3 === 0 ? 'nhsuk-grid-column-one-third' : 'nhsuk-grid-column-one-half'

  return (
    <section aria-label="Commissioning snapshot">
      {tiles.length > 0 ? (
        <ul className="nhsuk-grid-row nhsuk-card-group">
          {tiles.map(tile => (
            <li key={tile.key} className={`${columnClass} nhsuk-card-group__item`}>
              {tile.node}
            </li>
          ))}
        </ul>
      ) : null}
      {fundingCard ? <FundingCard card={fundingCard} /> : null}
    </section>
  )
}
