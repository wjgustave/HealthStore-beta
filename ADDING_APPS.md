# Adding Apps to Healthstore-Alpha

This guide explains how to add a new app (and optionally a new condition area) to the NHS Commissioner DTx Store.

---

## Condition Visibility

Not all conditions are visible in the live catalogue. Visibility is controlled by the `VISIBLE_CONDITIONS` array in `lib/visibleConditions.ts`:

```typescript
export const VISIBLE_CONDITIONS = ['copd', 'cardiac_rehab']
```

Apps belonging to hidden conditions still exist in the codebase (JSON files, imports, logos) but are filtered out of `getAllApps()` and `getConditionAreas()`. This means they do not appear in the catalogue, homepage, charts, or generated detail routes.

**Currently visible:** COPD, Cardiac rehabilitation
**Currently hidden:** Insomnia, Weight management, MSK / Osteoarthritis, Eating disorders

To show a hidden condition, add its id to `VISIBLE_CONDITIONS` in `lib/visibleConditions.ts`. No other changes are needed — dashboard stats, condition shortcuts, catalogue filters, and charts all derive from the filtered data automatically.

### NHSE £125k funding fields (`nhse_125k_eligible`, `nhse_125k_note`)

The ICB £125k technology funding scheme referenced in the UI is **COPD-context**. For apps whose primary condition is **`cardiac_rehab`**, set **`nhse_125k_note` to `null`** (and keep `nhse_125k_eligible` as `null`) so the “NHSE £125k funding” row does not appear under Financial and commercial considerations. Use non-null `nhse_125k_note` only where the scheme is relevant (typically COPD apps).

### `linked_funding_ids` and `content/funding/funding.json`

Each row in [`content/funding/funding.json`](content/funding/funding.json) includes **`commissioner_display`**:

- **`funding_and_adoption`** — ICB/ICS cash or regional adoption support (shown in **Related funding opportunities** and the commissioning snapshot).
- **`obligation_only`** — reserved for non-grant compliance-style rows (e.g. reporting programmes): **not** a cash opportunity; do **not** link from apps for Related funding; explain obligations via **NICE guidance** and the **Funding directory** intro, not as a funding card.
- **`provider_or_research`** — supplier R&D or research programmes (e.g. SBRI award to company, NIHR i4i): **not** shown in commissioner funding lists unless reclassified with clear ICB benefit.

Only ids with `commissioner_display: "funding_and_adoption"` appear when the PDP resolves `linked_funding_ids`. The shared [**Funding directory**](/funding) lists rows from `funding.json` (adoption, grants, and research-style programmes as present in content — not duplicate NICE obligation callouts).

### App detail page: where fields appear

The product detail template (`app/apps/[slug]/page.tsx` and `components/AppDetailSections.tsx`) maps JSON to these **main-column** sections (in order):

| Section | Key fields (typical) |
|---------|----------------------|
| **Why it matters locally** | `why_it_matters_locally`, `sustainability_highlight` |
| **Context of use** | `context_of_use` |
| **Scale and maturity** | `maturity_level`, `evidence_strength`, optional `evidence_strength_rationale`, `patients_covered_note`, and **`deployment_register`** — the structured **Where it's live** table (status-filterable; ICB / place / care setting / status / confidence per row). Legacy `named_sites` / `live_sites` / `deployments` are retained for back-compat and used as a fallback when `deployment_register` is absent. (`live_icbs` remains in JSON for compare / snippets.) |
| **What it takes locally** | `local_wraparound`, `local_wraparound_detail`, `onboarding_model`, `onboarding_detail`, `training_required`, `training_note`, `supplier_wrap`, `service_wrap_included`, `service_wrap_note`, `monitoring_note`, `escalation_note`, `operating_hours_caveat`, `implementation_prerequisites` |
| **Expected impact and case studies** | `expected_benefit_note`, `case_studies` (shown whenever `case_studies` has entries — not gated on `clinical_evidence_detailed`) |
| **Clinical evidence** | `evidence_summary`, `clinical_evidence_detailed` |
| **NICE guidance** | `nice_guidance_refs` |
| **Data quality flags** | `contradictory_evidence` |
| **Demo access** | `demo_notes`, `demo_variants` (both render when present) |
| **NHS and care system integrations** | Collapsible block from `technical_integrations` (NHS App / Login / Notify use the **hero** flags `nhs_app_integration`, `nhs_login_integration`, `nhs_notify_integration`; the table omits a duplicate NHS App row) |
| **Financial and commercial** | **Indicative financial cost** callout: `indicative_price_text`, `pricing_confidence`. Collapsible **Procurement, tariff and ROI detail**: `procurement_notes` / `contract_note`, `nhse_125k_note`, `tariff_considerations`, `roi_note`, `monitoring_model`, `minimum_conditions_for_success` |
| **Related funding opportunities** | `linked_funding_ids` (or legacy `funding_ids`), filtered to [`commissioner_display: funding_and_adoption`](content/funding/funding.json) rows only. NICE evidence-generation obligations are described on [**/funding**](/funding) and in the Funding directory intro, not here. The **NICE guidance** expander summarises linked NICE publications and programme references only. |
| **Express interest** (main column, last) | CTA copy uses `supplier_contact_name` / `supplier_name`; opens the interest modal (`data-express-interest`). Sidebar **Supplier contact information** shows `supplier_contact_email` (`mailto` link when present). |

---

## Step 1: Create the app JSON file

Create a new file at `content/apps/{slug}.json`. Use lowercase, hyphenated slugs (e.g. `my-new-app.json`).

Below is the full JSON template with every field annotated. Fields marked **(required)** must be present; fields marked **(optional)** can be omitted if information is not available.

```json
{
  "id": "my-new-app",
  "slug": "my-new-app",
  "app_name": "My New App",
  "supplier_name": "Supplier Ltd",
  "short_name": "My New App",
  "logo_path": "/logos/my-new-app.svg",

  "condition_tags": ["copd"],
  "pathway_tags": ["self-management", "remote-monitoring"],
  "outcome_tags": ["symptom-reduction", "self-management"],

  "supervision_model": "guided_self_help",
  "referral_modes": ["clinician_referral", "self_referral"],

  "one_line_value_proposition": "A single sentence summarising the app's unique value for commissioners.",
  "why_it_matters_locally": "2-3 sentences on why this app matters for local NHS commissioning.",
  "target_problem_statement": "The specific NHS problem this app addresses.",

  "nice_guidance_refs": [
    {
      "ref": "NICE HTG000",
      "url": "https://www.nice.org.uk/guidance/htg000",
      "type": "HTG",
      "date": "2025",
      "note": "Optional context note"
    }
  ],

  "evidence_summary": "Summary of the evidence base — RCTs, service evaluations, NICE assessments.",
  "evidence_strength": "strong",
  "evidence_strength_rationale": "Optional short prose shown under Evidence strength on the PDP (editorial overview aligned to Servita scoring).",

  "case_studies": [
    {
      "title": "Study title",
      "setting": "NHS Trust, duration",
      "sample_size": 100,
      "outcome": "Key results.",
      "caveat": "Any limitations or caveats.",
      "source": "Author et al., Journal Year"
    }
  ],

  "clinical_evidence_detailed": [
    {
      "id": "study-id",
      "ref": "Study reference label",
      "type": "RCT",
      "type_label": "Randomised controlled trial",
      "authors": "Author A et al.",
      "journal": "Journal Name",
      "year": 2024,
      "month": "March",
      "volume_issue": "10(2):e12345",
      "doi": "10.1234/example",
      "pmid": "12345678",
      "pmc": null,
      "trial_reg": null,
      "url_doi": "https://doi.org/10.1234/example",
      "url_pubmed": "https://pubmed.ncbi.nlm.nih.gov/12345678/",
      "url_full_text": null,
      "n": 100,
      "setting": "NHS Trust name, duration",
      "key_results": "Summary of key results.",
      "study_limitation": "Key limitation.",
      "peer_reviewed": true,
      "coi": false,
      "data_quality_flag": false,
      "data_quality_note": null
    }
  ],

  "maturity_level": "scaled",
  "live_sites": "Optional legacy prose — use named_sites for structured listings.",
  "named_sites": [
    { "name": "NHS Trust A", "status": "active" },
    { "name": "Example pilot trust", "status": "active" }
  ],
  "live_icbs": 5,
  "patients_covered_note": "Number of patients or deployments.",
  "deployment_register": [
    {
      "site": "Example NHS FT — named service",
      "condition": "Condition / use case",
      "icb": "NHS Example ICB",
      "location": "Place / locality within ICB",
      "delivery": "How it's delivered (home / hub / clinic)",
      "care_setting": "Secondary care",
      "status": "live",
      "confidence": "high",
      "notes": "Context: scale, dates, corroboration, caveats."
    }
  ],

  "dtac_status": "passed",
  "dtac_note": "Any notes about DTAC status.",
  "device_class": "Class I SaMD",
  "dcb0129_status": "Confirmed",
  "dcb0160_boilerplate_available": true,
  "dspt_status": "Compliant",
  "iso27001": "Certified",
  "cyber_essentials": "Held",
  "cyber_notes": "Additional security context.",
  "gdpr_note": "Data hosting and DPA terms.",

  "target_patients": "Who the app is for.",
  "exclusions": "Who should not use it.",

  "onboarding_model": "clinician_led",
  "onboarding_detail": "How patients get started.",
  "supplier_wrap": "What the supplier provides.",
  "local_wraparound": "medium",
  "local_wraparound_detail": "What the local NHS team needs to do.",
  "training_required": true,
  "training_note": "Training details.",
  "monitoring_model": "Description of monitoring approach.",
  "monitoring_note": "Monitoring caveats.",
  "escalation_note": "Escalation pathways.",
  "operating_hours_caveat": "Not a 24/7 service.",
  "implementation_prerequisites": [
    "Prerequisite 1",
    "Prerequisite 2"
  ],

  "pricing_model": "local_licence",
  "national_price_available": false,
  "indicative_price_text": "Contact supplier for NHS pricing.",
  "pricing_confidence": "not_stated",
  "free_offer_flag": false,
  "service_wrap_included": true,
  "service_wrap_note": "What is included in the service.",
  "contract_note": "Procurement routes.",
  "expected_benefit_note": "Expected clinical and financial benefits.",
  "tariff_considerations": "Tariff context for commissioners.",
  "provider_income_note": "Not stated.",
  "roi_note": "ROI drivers and evidence.",

  "funding_ids": [],
  "nhse_125k_eligible": null,
  "nhse_125k_note": "Not applicable.",

  "nhs_app_integration": false,
  "nhs_login_integration": false,
  "nhs_notify_integration": false,
  "minimum_conditions_for_success": "What must be in place for deployment to succeed.",
  "procurement_notes": "Procurement route guidance.",
  "content_confidence": "Supplier-reported",
  "linked_funding_ids": [],

  "technical_integrations": {
    "fhir": "Not confirmed",
    "emis": "Not confirmed",
    "nhs_app": false,
    "population_health_dashboard": false,
    "device_integration": "Description of device connectivity",
    "languages": ["English"],
    "data_hosting": "UK-based servers"
  },

  "context_of_use": {
    "population": "Target population description",
    "pathways": ["Pathway 1", "Pathway 2"],
    "care_settings": ["Primary care", "Secondary care"],
    "therapeutic_purpose": "What the app does therapeutically",
    "hcp_involvement": "Level of HCP involvement required",
    "nice_scope": "NICE guidance reference and scope"
  },

  "demo_variants": [
    { "label": "Product website", "url": "https://example.com", "type": "website" }
  ],
  "demo_notes": "Contact supplier for a demonstration.",
  "supplier_contact_email": "nhs@example.com",
  "supplier_contact_name": "Supplier NHS team",
  "last_reviewed_date": "2026-03-17",
  "source_summary": "Sources used to compile this entry.",
  "confidence_note": "Verify all information with the supplier before procurement."
}
```

### Allowed enum values

| Field | Allowed values |
|-------|---------------|
| `supervision_model` | `self_management_only`, `guided_self_help`, `non_continuous_review`, `active_remote_management` |
| `maturity_level` | `scaled`, `multi_site_live`, `limited_live`, `pilot` |
| `evidence_strength` | `low`, `moderate`, `strong` |
| `dtac_status` | `passed`, `passed_refresh_required`, `required_not_confirmed`, `not_applicable` |
| `local_wraparound` | `low`, `medium`, `high` |
| `content_confidence` | `Confirmed`, `Supplier-reported`, `Illustrative` |
| `condition_tags` | Must match an `id` in `content/conditions/conditions.json` |
| `clinical_evidence_detailed[].type` | `RCT`, `observational`, `service_eval`, `grey_lit`, `nice_assessment`, `real_world`, `implementation_science`, `evidence_gap` |
| `named_sites[].status` | `active`, `decommissioned`, `unknown` — use `unknown` when deployment status is not evidenced in catalogue sources |
| `deployment_register[].status` | `live`, `pilot`, `research`, `historic`, `undocumented`, `unknown` |
| `deployment_register[].confidence` | `high`, `medium`, `low` (optional — omit when provenance is unclear) |

**Where it's live (`deployment_register`):** Canonical, structured deployment data rendered as the PDP **Where it's live** table (in the Deployment & adoption tab) and summarised in the persistent header strip. Each row: required `site`; optional `condition`, `icb`, `location` (within ICB), `delivery` (how/where delivered), `care_setting` (setting/tier), `status` (see enum), `confidence`, and `notes` (context, dates, corroboration, caveats). The table is filterable by status (live / pilot & research / historic) and distinguishes "currently live" from "ever procured". Full rationale, taxonomy and migration rules in [docs/PDP_WHERE_ITS_LIVE_REDESIGN.md](docs/PDP_WHERE_ITS_LIVE_REDESIGN.md). When `deployment_register` is absent, the PDP falls back to `named_sites` / `live_sites`.

**Live sites (`named_sites`):** Prefer an array of `{ "name": string, "status": ... }` rows for the PDP **Live sites** list (with Active / Decommissioned / Unknown indicators). **`live_sites`** remains supported as legacy free-text; if **`named_sites`** is non-empty, the PDP renders the structured list only (not both). Aggregate copy without discrete organisations may be modelled as a single row — commonly **`active`** when treated as current catalogue deployment scope; use **`unknown`** only when status genuinely cannot be classified. **`deployments`** (extended footprint metadata) renders only when **`named_sites`** is absent, to avoid duplicate lists. **Editorial note:** Use **`decommissioned`** when a site is evidenced as no longer live; prefer **`active`** for current deployments listed in the catalogue unless you need **`unknown`** for ambiguous cases. **PDP contact:** Each structured row has an info control with a **placeholder** email derived from the site `name` as `{slug}.pulmonary.sleep@nhs.net` (`lib/liveSiteContact.ts`); adjust slug logic there if editorial needs a different pattern.

---

## Step 2: Add a logo

Place an SVG logo at `public/logos/{slug}.svg`. The recommended format is 40x40px with an 8px border-radius. If no logo is available, create a placeholder:

```xml
<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
  <rect width="40" height="40" rx="8" fill="#005EB8"/>
  <text x="20" y="27" text-anchor="middle" font-family="Arial,sans-serif"
        font-size="20" font-weight="700" fill="white">X</text>
</svg>
```

Replace `X` with the first letter of the app name, and the fill colour with the condition accent colour.

---

## Step 3: Register the app in `lib/data.ts`

1. Add an import at the top of the file:

```typescript
import myNewApp from '@/content/apps/my-new-app.json'
```

2. Add the variable to the `allAppsUnfiltered` array in `lib/data.ts`:

```typescript
const allAppsUnfiltered: App[] = [myCOPD, clinitouch, /* ...existing... */, myNewApp]
```

The app will only appear in the live catalogue if its `condition_tags` include a condition listed in `VISIBLE_CONDITIONS`. See the **Condition Visibility** section above.

---

## Step 4: (If adding a new condition area)

If the app belongs to a condition that does not yet exist, you must update these files:

### 4a. `content/conditions/conditions.json`

Add a new entry:

```json
{
  "id": "new_condition",
  "label": "New Condition",
  "description": "Description for the condition area",
  "icon": "heart",
  "app_count": 1,
  "colour": "#HexColour"
}
```

### 4b. App UI accent (no per-condition TSX maps)

App cards, detail-page CTAs/links, and catalogue CTAs use a **single** NHS blue accent: `STORE_ACCENT` in [`lib/storeAccent.ts`](lib/storeAccent.ts) (aligned with `--nhs-blue` in `globals.css`). **Adding a new condition does not require editing colour maps** in `page.tsx`, `components/catalogue/ProductCard.tsx`, or `[slug]/page.tsx`.

For **Browse by condition** tiles and **dashboard chart** segments, colours still come from `content/conditions/conditions.json` (`colour` on each condition). Set an appropriate hex when you add a condition there.

For the **catalogue condition or pathway page**, add an entry to `CATALOGUE_PATHWAYS` in `lib/cataloguePathways.ts` with its address (`slug`), name, the condition ids it covers and a one-sentence introduction. The page at `/catalogue/{slug}`, its card on `/catalogue` and the product breadcrumbs appear automatically once the pathway has a product available to commission. See [`docs/CATALOGUE_CONDITION_PAGES.md`](docs/CATALOGUE_CONDITION_PAGES.md).

### 4c. `components/Badges.tsx`

Add the display label to the `labels` map in the `ConditionTag` component:

```typescript
const labels: Record<string, string> = {
  // ...existing...
  new_condition: 'New Condition',
}
```

### 4d. `components/HealthIcons.tsx`

1. Create a new SVG icon component
2. Add it to the `conditionIcons` map

---

## Step 5: Verify

Run the build and check:

```bash
npm run build
```

Confirm:
- The new app appears at `/apps/{slug}`
- The app appears in the hub at `/apps` and in the **Product catalogue** at `/apps/condition-catalogue`
- Condition shortcut counts on the homepage update
- The detail page renders all sections correctly

---

## File checklist

| Step | File | Action |
|------|------|--------|
| 1 | `content/apps/{slug}.json` | Create from template |
| 2 | `public/logos/{slug}.svg` | Add logo SVG |
| 3 | `lib/data.ts` | Add import + register in `getAllApps()` |
| 4a | `content/conditions/conditions.json` | Add condition (new condition only) |
| 4b | `lib/cataloguePathways.ts` | Add a pathway entry for the catalogue page (new condition only) |
| 4c | `components/Badges.tsx` | Add label (new condition only) |
| 4d | `components/HealthIcons.tsx` | Add icon (new condition only) |
