import type { ReactNode } from 'react'
import {
  AlertBox,
  DtacBadge,
  EffortBadge,
  EvidenceBadge,
  FundingStatusBadge,
  MaturityBadge,
  SupervisionBadge,
} from '@/components/Badges'
import enumsData from '@/content/common/enums.json'
import ProductVideosSection from '@/components/ProductVideosSection'
import { DeviceClassDetails } from '@/components/DeviceClassDetails'
import { DeploymentRegisterTable } from '@/components/DeploymentRegisterTable'
import { Tag } from '@/components/nhsuk/Tag'
import { WarningCallout } from '@/components/nhsuk/WarningCallout'
import { getDeploymentRegister } from '@/lib/deploymentRegister'
import { CHECK_WITH_SUPPLIER, getCommissionerFacingFunding } from '@/lib/data'

/** Summary list row (official NHS Summary list markup); the value is muted when empty. */
function SummaryRow({
  label,
  value,
  children,
}: {
  label: string
  value?: string | null
  mutedWhenEmpty?: boolean
  children?: ReactNode
}) {
  const has = children != null ? true : !!(value && String(value).trim())
  return (
    <div className="nhsuk-summary-list__row">
      <dt className="nhsuk-summary-list__key">{label}</dt>
      <dd className={`nhsuk-summary-list__value${has ? '' : ' nhsuk-u-secondary-text-colour'}`}>
        {children ?? (has ? value : CHECK_WITH_SUPPLIER)}
      </dd>
    </div>
  )
}

export function TechnicalIntegrationTable({
  app,
  excludeLabels = [],
}: {
  app: any
  /** Row labels to omit (e.g. narrative Resources technical specification). */
  excludeLabels?: string[]
}) {
  const ti = app.technical_integrations
  const exclude = new Set(excludeLabels)
  const nhsLoginDisplay =
    app.nhs_login_integration === true
      ? 'Yes'
      : app.nhs_login_integration === false
        ? 'No'
        : 'Not confirmed'
  const nhsNotifyDisplay =
    app.nhs_notify_integration === true
      ? 'Yes'
      : app.nhs_notify_integration === false
        ? 'No'
        : 'Not confirmed'

  const platformTags: string[] = app.platform_tags ?? app.platforms ?? []
  const platformsDisplay =
    platformTags.length > 0 ? platformTags.join(', ') : 'iOS, Android, Web'

  const rows: { label: string; value: string | undefined }[] = [
    { label: 'Platforms', value: platformsDisplay },
  ]
  if (ti) {
    rows.push(
      { label: 'FHIR', value: ti.fhir },
      { label: 'EMIS', value: ti.emis },
    )
  }
  rows.push({ label: 'NHS Login', value: nhsLoginDisplay })
  rows.push({ label: 'NHS Notify', value: nhsNotifyDisplay })
  if (ti) {
    rows.push(
      { label: 'Population health dashboard', value: ti.population_health_dashboard ? 'Yes' : 'No' },
      { label: 'Device integration', value: ti.device_integration },
      { label: 'Languages', value: ti.languages?.join(', ') },
      { label: 'Data hosting', value: ti.data_hosting },
    )
  }

  return (
    <dl className="nhsuk-summary-list">
      {rows.filter((r) => !exclude.has(r.label)).map(r => (
        <div key={r.label} className="nhsuk-summary-list__row">
          <dt className="nhsuk-summary-list__key">{r.label}</dt>
          <dd className={`nhsuk-summary-list__value${r.value ? '' : ' nhsuk-u-secondary-text-colour'}`}>
            {r.value || 'Not confirmed'}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function ScaleAndMaturitySection({ app, showDeploymentRegister = true }: { app: any; showDeploymentRegister?: boolean }) {
  const deploymentRows = getDeploymentRegister(app)

  return (
    <div>
      <dl className="nhsuk-summary-list">
        <div className="nhsuk-summary-list__row">
          <dt className="nhsuk-summary-list__key">Maturity</dt>
          <dd className="nhsuk-summary-list__value"><MaturityBadge level={app.maturity_level} /></dd>
        </div>
        <div className="nhsuk-summary-list__row">
          <dt className="nhsuk-summary-list__key">Evidence strength</dt>
          <dd className="nhsuk-summary-list__value"><EvidenceBadge strength={app.evidence_strength} /></dd>
        </div>
        {app.evidence_strength_rationale && (
          <div className="nhsuk-summary-list__row">
            <dt className="nhsuk-summary-list__key">Evidence overview</dt>
            <dd className="nhsuk-summary-list__value">{app.evidence_strength_rationale}</dd>
          </div>
        )}
        {app.patients_covered_note && (
          <div className="nhsuk-summary-list__row">
            <dt className="nhsuk-summary-list__key">Population reach</dt>
            <dd className="nhsuk-summary-list__value">{app.patients_covered_note}</dd>
          </div>
        )}
      </dl>
      {showDeploymentRegister && (
        <div>
          <p className="nhsuk-u-font-weight-bold">Where it&apos;s live</p>
          <DeploymentRegisterTable rows={deploymentRows} />
        </div>
      )}
    </div>
  )
}

export function hasWhatItTakesContent(app: any) {
  return !!(
    app.onboarding_detail ||
    app.onboarding_model ||
    app.local_wraparound_detail ||
    app.local_wraparound ||
    app.training_note ||
    app.training_required ||
    app.supplier_wrap ||
    app.service_wrap_note ||
    app.service_wrap_included !== undefined ||
    (app.implementation_prerequisites?.length > 0) ||
    app.monitoring_note ||
    app.operating_hours_caveat ||
    app.escalation_note
  )
}

export function WhatItTakesLocallySection({ app }: { app: any; accent: string }) {
  if (!hasWhatItTakesContent(app)) return null

  return (
    <div>
      {app.local_wraparound && (
        <p>
          <span className="nhsuk-u-font-weight-bold">Local effort</span>{' '}
          <EffortBadge level={app.local_wraparound} />
        </p>
      )}
      {app.local_wraparound_detail && <p>{app.local_wraparound_detail}</p>}
      {app.onboarding_model && (
        <p>
          <strong>Onboarding model:</strong>{' '}
          {String(app.onboarding_model).replace(/_/g, ' ')}
        </p>
      )}
      {app.onboarding_detail && (
        <p>
          <strong>Onboarding:</strong> {app.onboarding_detail}
        </p>
      )}
      {(app.training_required || app.training_note) && (
        <p>
          <strong>Training:</strong>{' '}
          {app.training_required ? 'Required. ' : ''}{app.training_note ?? ''}
        </p>
      )}
      {app.supplier_wrap && (
        <p>
          <strong>Supplier wrap:</strong> {app.supplier_wrap}
        </p>
      )}
      {(app.service_wrap_included !== undefined || app.service_wrap_note) && (
        <p>
          <strong>Service wrap:</strong>{' '}
          {app.service_wrap_included === true ? 'Included in offer. ' : app.service_wrap_included === false ? 'Not included by default. ' : ''}{app.service_wrap_note ?? ''}
        </p>
      )}
      {app.monitoring_note && (
        <p>
          <strong>Monitoring:</strong> {app.monitoring_note}
        </p>
      )}
      {app.escalation_note && (
        <p>
          <strong>Escalation:</strong> {app.escalation_note}
        </p>
      )}
      {app.operating_hours_caveat && (
        <div className="nhsuk-inset-text">
          <span className="nhsuk-u-visually-hidden">Information: </span>
          <p>
            <strong>Hours caveat:</strong> {app.operating_hours_caveat}
          </p>
        </div>
      )}
      {app.implementation_prerequisites?.length > 0 && (
        <>
          <p className="nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-2">Prerequisites</p>
          <ul className="nhsuk-list nhsuk-list--bullet">
            {app.implementation_prerequisites.map((p: string, i: number) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

/** Card heading tag for the evidence cards; the level follows the surrounding section. */
type CardHeadingLevel = 3 | 4

/**
 * Case study card — type tag, title, detail (setting, sample size, outcome), source footer.
 */
function CaseStudyCard({
  caseStudy: cs,
  plain,
  headingLevel,
}: {
  caseStudy: any
  plain?: boolean
  headingLevel: CardHeadingLevel
}) {
  const hasDetail = !!(cs.setting || cs.sample_size || cs.outcome)
  const typeLabel = cs.type_label ?? 'Case study'
  const Heading = `h${headingLevel}` as 'h3' | 'h4'
  return (
    <div className="nhsuk-card">
      <div className="nhsuk-card__content">
        {plain ? (
          <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-2">{typeLabel}</p>
        ) : (
          <p className="nhsuk-u-margin-bottom-2">
            <Tag colour="grey" text={typeLabel} />
          </p>
        )}
        <Heading className="nhsuk-card__heading nhsuk-heading-s">{cs.title ?? cs.setting}</Heading>
        {hasDetail ? (
          <>
            {(cs.setting && cs.title) || cs.sample_size ? (
              <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-2">
                {cs.setting && cs.title ? cs.setting : null}
                {cs.setting && cs.title && cs.sample_size ? ' ' : null}
                {cs.sample_size ? (
                  plain ? (
                    `n = ${cs.sample_size.toLocaleString()}`
                  ) : (
                    <Tag colour="grey" text={`n = ${cs.sample_size.toLocaleString()}`} />
                  )
                ) : null}
              </p>
            ) : null}
            {cs.outcome ? <p>{cs.outcome}</p> : null}
          </>
        ) : null}
        {cs.source ? (
          <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-0">Source: {cs.source}</p>
        ) : null}
      </div>
    </div>
  )
}

/**
 * Clinical publication / evaluation card — shared visual language for the
 * "Clinical publications and evaluations" subsection and peer-reviewed studies
 * in case-study grids. Type and peer-reviewed labels render as plain caption text.
 */
export function PeerReviewedEvaluationCard({
  study,
  headingLevel = 3,
}: {
  study: any
  accent: string
  headingLevel?: CardHeadingLevel
}) {
  const meta = [study.authors, study.journal, study.year].filter(Boolean).join(' · ')
  const links = [
    study.url_doi && !study.url_pubmed && { href: study.url_doi, label: 'DOI (opens in a new tab)' },
    study.url_pubmed && { href: study.url_pubmed, label: 'PubMed (opens in a new tab)' },
    study.url_pmc && { href: study.url_pmc, label: 'PMC (open) (opens in a new tab)' },
    study.url_full_text && !study.url_doi && !study.url_pubmed
      ? { href: study.url_full_text, label: study.source_label ? `${study.source_label} (opens in a new tab)` : 'Source (opens in a new tab)' }
      : null,
  ].filter(Boolean) as { href: string; label: string }[]

  const hasDetail = !!(meta || study.n || study.key_results || study.setting)
  const typeLabel = study.type_label ?? study.type ?? 'Publication'
  const Heading = `h${headingLevel}` as 'h3' | 'h4'
  const detailMeta = study.setting || meta || null

  return (
    <div className="nhsuk-card">
      <div className="nhsuk-card__content">
        <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-2">
          {study.peer_reviewed ? (
            <>
              Peer-reviewed
              {(study.type_label || study.type) ? <> {typeLabel}</> : null}
            </>
          ) : (
            typeLabel
          )}
        </p>
        <Heading className="nhsuk-card__heading nhsuk-heading-s">{study.ref}</Heading>
        {hasDetail ? (
          <>
            {(detailMeta || study.n) ? (
              <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-2">
                {detailMeta}
                {detailMeta && study.n ? ' ' : null}
                {study.n ? `n = ${study.n.toLocaleString()}` : null}
              </p>
            ) : null}
            {study.key_results ? <p>{study.key_results}</p> : null}
          </>
        ) : null}
        {links.length > 0 ? (
          <ul className="nhsuk-list nhsuk-body-s nhsuk-u-margin-bottom-0">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="nhsuk-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        ) : study.source_label ? (
          <p className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-margin-bottom-0">Source: {study.source_label}</p>
        ) : null}
      </div>
    </div>
  )
}

export function CaseStudyCards({
  caseStudies,
  studies = [],
  accent = 'var(--nhs-blue)',
  plainCards = false,
}: {
  caseStudies: any[]
  /** Peer-reviewed studies to surface alongside case studies (rendered first). */
  studies?: any[]
  accent?: string
  /** Flat cards: type and sample size as plain caption text instead of tags. */
  plainCards?: boolean
}) {
  return (
    <ul className="nhsuk-grid-row nhsuk-card-group">
      {studies.map((s: any, i: number) => (
        <li key={`study-${s.id ?? i}`} className="nhsuk-grid-column-one-half nhsuk-card-group__item">
          <PeerReviewedEvaluationCard study={s} accent={accent} headingLevel={4} />
        </li>
      ))}
      {caseStudies.map((cs: any, i: number) => (
        <li key={`case-${i}`} className="nhsuk-grid-column-one-half nhsuk-card-group__item">
          <CaseStudyCard caseStudy={cs} plain={plainCards} headingLevel={4} />
        </li>
      ))}
    </ul>
  )
}

export function shouldShowImpactSection(app: any) {
  const hasImpact = !!(app.expected_benefit_note && String(app.expected_benefit_note).trim())
  const hasCases = app.case_studies?.length > 0
  const hasVideos = app.product_videos?.length > 0
  return !!(hasImpact || hasCases || hasVideos)
}

export function ImpactAndCaseStudiesSection({
  app,
  showCaseStudies = true,
  showVideos = true,
}: {
  app: any
  showCaseStudies?: boolean
  showVideos?: boolean
}) {
  const hasImpact = !!(app.expected_benefit_note && String(app.expected_benefit_note).trim())
  const hasCases = showCaseStudies && app.case_studies?.length > 0
  const hasVideos = showVideos && app.product_videos?.length > 0
  if (!hasImpact && !hasCases && !hasVideos) return null

  return (
    <div>
      {hasImpact && <p>{app.expected_benefit_note}</p>}
      {hasCases && <CaseStudyCards caseStudies={app.case_studies} />}
      {hasVideos && <ProductVideosSection videos={app.product_videos} embedded />}
    </div>
  )
}

export function shouldShowDemoAccess(app: any) {
  return (app.demo_variants?.length > 0) || !!(app.demo_notes && String(app.demo_notes).trim())
}

const SUPPLIER_STUDIES_LINKS: Record<string, { href: string; label: string }> = {
  luscii: {
    href: 'https://luscii.co.uk/evidence#:~:text=Published%20Luscii%20Studies',
    label: 'Published Luscii studies',
  },
  mycopd: {
    href: 'https://mymhealth.com/studies',
    label: 'My mHealth studies',
  },
  myheart: {
    href: 'https://mymhealth.com/studies',
    label: 'My mHealth studies',
  },
}

export function DemoAccessSection({ app }: { app: any; accent: string }) {
  const hasDemo = (app.demo_variants?.length > 0) || !!(app.demo_notes && String(app.demo_notes).trim())
  const studiesLink = SUPPLIER_STUDIES_LINKS[app.slug]
  if (!hasDemo && !studiesLink) return null

  return (
    <div>
      {app.demo_notes && <p>{app.demo_notes}</p>}
      {(app.demo_variants?.length > 0 || studiesLink) && (
        <ul className="nhsuk-list">
          {app.demo_variants?.map((d: any) => (
            <li key={d.url}>
              <a href={d.url} target="_blank" rel="noopener noreferrer" className="nhsuk-link">
                {d.label} (opens in a new tab)
              </a>
            </li>
          ))}
          {studiesLink && (
            <li>
              <a href={studiesLink.href} target="_blank" rel="noopener noreferrer" className="nhsuk-link">
                {studiesLink.label} (opens in a new tab)
              </a>
            </li>
          )}
        </ul>
      )}
    </div>
  )
}

const PRICING_MODEL_LABELS = (enumsData as { pricing_labels?: Record<string, string> }).pricing_labels ?? {}

export function formatPricingConfidence(raw: string | undefined): string | null {
  if (!raw) return null
  const map: Record<string, string> = {
    not_stated: 'Not stated',
    supplier_reported: 'Supplier-reported',
    confirmed: 'Confirmed',
  }
  return map[raw] ?? raw.replace(/_/g, ' ')
}

export function formatPricingModelDisplay(raw: string | undefined): string {
  if (!raw || String(raw).trim() === '') return CHECK_WITH_SUPPLIER
  const key = String(raw).trim()
  if (PRICING_MODEL_LABELS[key]) return PRICING_MODEL_LABELS[key]
  return key
}

function yesNo(value: boolean | undefined | null): string {
  if (value === true) return 'Yes'
  if (value === false) return 'No'
  return CHECK_WITH_SUPPLIER
}

/** Pricing, procurement, service wrap — mirrors healthstore-m “Commercial model and cost”. */
export function CommercialModelAndCostSection({ app }: { app: any }) {
  const procurement = app.procurement_notes ?? app.contract_note
  const serviceWrapDetail = app.service_wrap_description ?? app.service_wrap_note
  const conf = formatPricingConfidence(app.pricing_confidence)

  return (
    <div>
      <dl className="nhsuk-summary-list">
        <SummaryRow label="Pricing model" value={formatPricingModelDisplay(app.pricing_model)} />
        <SummaryRow
          label="National price"
          value={
            app.national_price_available === true
              ? 'Available'
              : app.national_price_available === false
                ? 'Not available'
                : null
          }
          mutedWhenEmpty
        />
        <SummaryRow label="Indicative price">
          {app.indicative_price_text ?? <span className="nhsuk-u-secondary-text-colour">{CHECK_WITH_SUPPLIER}</span>}
          {conf ? (
            <span className="nhsuk-body-s nhsuk-u-secondary-text-colour nhsuk-u-display-block nhsuk-u-margin-top-2 nhsuk-u-margin-bottom-0">
              Pricing confidence: {conf}
            </span>
          ) : null}
        </SummaryRow>
        <SummaryRow label="Service wrap included" value={yesNo(app.service_wrap_included)} />
        <SummaryRow label="Service wrap details" value={serviceWrapDetail} mutedWhenEmpty />
        <SummaryRow label="Procurement notes" value={procurement} mutedWhenEmpty />
        {app.nhse_125k_note && (
          <SummaryRow label="NHSE £125k funding" value={app.nhse_125k_note} />
        )}
        {app.monitoring_model && (
          <SummaryRow label="Monitoring / ongoing service model" value={app.monitoring_model} />
        )}
      </dl>
      {app.free_offer_flag === true && (
        <AlertBox type="warning">
          <strong>Free-tier access: </strong>
          Free-tier access typically does not include a full supplier service wrap. The ICB should expect to
          provide local onboarding, training and support independently unless otherwise agreed in contract.
        </AlertBox>
      )}
    </div>
  )
}

/**
 * Safety & governance group: clinical safety (Maisie) + information governance (Deb).
 * Surfaces assurance detail that previously only appeared compressed in the sidebar.
 */
export function SafetyAndGovernanceSection({ app }: { app: any }) {
  return (
    <div>
      {app.clinical_safety_alert ? (
        <AlertBox type="danger"><strong>Clinical safety: </strong>{app.clinical_safety_alert}</AlertBox>
      ) : null}

      <p className="nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-2">Clinical safety</p>
      <dl className="nhsuk-summary-list">
        <SummaryRow label="DTAC">
          <DtacBadge status={app.dtac_status} />
          {app.dtac_note ? <> {app.dtac_note}</> : null}
        </SummaryRow>
        <SummaryRow label="DCB0129 (manufacturer)" value={app.dcb0129_status} mutedWhenEmpty />
        <SummaryRow label="DCB0160 (deploying org)">
          {app.dcb0160_boilerplate_available
            ? 'Boilerplate clinical safety case available to support local DCB0160.'
            : 'No supplier boilerplate recorded — complete local DCB0160 safety case.'}
        </SummaryRow>
        <SummaryRow label="Device class">
          <p className="nhsuk-u-font-weight-bold">{app.device_class ?? CHECK_WITH_SUPPLIER}</p>
          {app.device_class_note && <p>{app.device_class_note}</p>}
          <DeviceClassDetails deviceClass={app.device_class} />
        </SummaryRow>
        <SummaryRow label="Supervision model">
          <SupervisionBadge model={app.supervision_model} />
        </SummaryRow>
      </dl>

      <div id="data-information-governance">
        <p className="nhsuk-u-font-weight-bold nhsuk-u-margin-bottom-2">Data & information governance</p>
        <dl className="nhsuk-summary-list">
          <SummaryRow label="GDPR / data protection" value={app.gdpr_note} mutedWhenEmpty />
          <SummaryRow label="ISO 27001" value={app.iso27001} mutedWhenEmpty />
          <SummaryRow label="Cyber Essentials" value={app.cyber_essentials} mutedWhenEmpty />
          <SummaryRow label="DSP Toolkit" value={app.dspt_status} mutedWhenEmpty />
        </dl>
        {app.cyber_notes && <WarningCallout text={app.cyber_notes} />}
      </div>
    </div>
  )
}

export function RelatedFundingSection({ fundingIds }: { fundingIds: string[] }) {
  const funding = getCommissionerFacingFunding(fundingIds)
  if (funding.length === 0) return null
  return (
    <div>
      {funding.map((f: any) => (
        <div key={f.id} className="nhsuk-card">
          <div className="nhsuk-card__content">
            <h3 className="nhsuk-card__heading nhsuk-heading-s">{f.title}</h3>
            <p className="nhsuk-u-margin-bottom-2">
              <FundingStatusBadge status={f.status} />
            </p>
            <p>{f.description}</p>
            {f.total_value && (
              <p className="nhsuk-body-s nhsuk-u-secondary-text-colour">Value: {f.total_value}</p>
            )}
            {f.external_url && (
              <p className="nhsuk-u-margin-bottom-0">
                <a href={f.external_url} target="_blank" rel="noopener noreferrer" className="nhsuk-link">
                  {f.external_url_label ?? `More information about ${f.title}`} (opens in a new tab)
                </a>
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
