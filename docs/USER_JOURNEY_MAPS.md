# User journey maps — Commissioner Store (healthstore-alpha)

**Version:** 1.0  
**Audience:** UX design, service design, content design, research; pairs with [`BA_REQUIREMENTS_BASELINE.md`](BA_REQUIREMENTS_BASELINE.md).  
**Scope:** Journeys reflect **as-built behaviour** in this repository unless labelled *Target / programme*. For Epic intent and Alpha Definition of Done gaps, see **§14** in the BA baseline (Jira **UX/UI Commissioner Store**).

---

## How to use this document

1. Use **[Personas](#persona-quick-reference)** and **[Stage model](#shared-stage-model)** consistently across workshops and critique.
2. Each journey links to **REQ / IA IDs** in [`BA_REQUIREMENTS_BASELINE.md`](BA_REQUIREMENTS_BASELINE.md) for BA and test traceability.
3. Rows marked **Prototype** describe today’s interactive demo. **Programme** or **Beta** denotes future NHS capability (auth, MI/BI, procurement case management, etc.).
4. **Emotional curve** entries are **hypotheses** — validate with commissioner research.
5. Engineering detail: compare acceptance → [`compare-page-acceptance.md`](compare-page-acceptance.md).
6. **Screen-level flows** (decisions, branches, routes): [`USER_FLOWS.md`](USER_FLOWS.md).

---

## Persona quick reference

| Persona | Description (as implemented or adjacent) | Typical routes |
|---------|---------------------------------------------|----------------|
| **Commissioner** | Browses the catalogue, product pages and comparison tool after the site password. | `/gate` → `/` → `/catalogue` / product pages / `/compare` |
| **Visitor** | Can read the cookies page. The rest of the prototype asks for the site password first. | `/gate`, `/cookies` |

---

## Shared stage model

Reuse this horizontal scale on every map. It aligns with Epic language (**discover, evaluate, procure, monitor**) while fitting the prototype.

| Stage | Epic alignment | Typical prototype activity |
|-------|----------------|----------------------------|
| **Orient** | Context-setting | Sign-in, entity selection, home / dashboard band |
| **Discover** | Discover | Product catalogue, condition and pathway pages |
| **Appraise** | Evaluate | Product pages, comparison tool |
| **Decide / act** | Procure (early) | Expression of interest; copy links; *full case workflow = programme* |
| **Follow-up** | Monitor / govern | *Operational reporting = programme*; prototype home copy may imply monitoring only |

---

## Journey 1 — Enter the prototype

**Primary persona:** Commissioner.  
**Goal:** Open the prototype and reach the home page.

### Happy path

| Step | Stage | Touchpoint | System / backstage |
|------|--------|------------|-------------------|
| 1 | Orient | User opens the store. Without the site cookie they see **`/gate`**. | [`middleware.ts`](../middleware.ts), [`app/gate/page.tsx`](../app/gate/page.tsx). |
| 2 | Orient | User enters the shared password and continues to **home** `/`. | [`app/page.tsx`](../app/page.tsx). |

### Traceability

`ROL-001`, `ROL-005`, `IA-001`, `IA-011`.

### Flow (summary)

```mermaid
flowchart LR
  startNode[Visit_store] --> gatePage[Gate]
  gatePage --> homePage[Home]
```

---

## Journey 2 — Find and open a product

**Primary persona:** Commissioner (any signed-in variant).  
**Goal:** Discover NICE-relevant apps for a commissioning question and open a trustworthy PDP.

### Happy path

| Step | Stage | Touchpoint | System / backstage |
|------|--------|------------|-------------------|
| 1 | Discover | **Header** → **Product catalogue** → **`/catalogue`**. | [`components/app/SiteShell.tsx`](../components/app/SiteShell.tsx), [`app/catalogue/page.tsx`](../app/catalogue/page.tsx). |
| 2 | Discover | **Product catalogue** (`/catalogue`) → condition or pathway card → **`/catalogue/{pathway}`**, for example `/catalogue/copd-and-pulmonary-rehab`. | [`app/catalogue/[pathway]/page.tsx`](../app/catalogue/[pathway]/page.tsx), [`lib/cataloguePathways.ts`](../lib/cataloguePathways.ts); one page per pathway, no filters ([`CATALOGUE_CONDITION_PAGES.md`](CATALOGUE_CONDITION_PAGES.md)). |
| 3 | Appraise | User opens a card → **`/apps/[slug]`** PDP. | [`app/apps/[slug]/page.tsx`](../app/apps/[slug]/page.tsx); content from JSON ([`content/`](../content/), [`ADDING_APPS.md`](../ADDING_APPS.md)). |

### Emotional curve (hypothesis)

**Curiosity** in catalogue → **cognitive load** if many filters/labels → **trust** if evidence and badges read clearly.

### Pain points and risks

| Area | Notes |
|------|--------|
| Data source | Catalogue is **curated JSON**, not live NICE API — currency must be communicated. |
| Visibility | Some conditions gated in code — commissioners may not see full national range in demo. |
| “Not stated” | Sparse fields weaken confidence; compare [`compare-page-acceptance.md`](compare-page-acceptance.md). |

### Opportunities

| Type | Idea |
|------|------|
| UCD | Filter IA, empty states, progressive disclosure for clinical evidence. |
| Programme | Structured NICE assurance feeds (**DTX-562**); tariff clarity (**DTX-533**). |
| Content | Backfill PDP fields per engineering guides. |

### Traceability

`IA-002`–`IA-006`, `IA-011`, `CAT-001`, `CAT-002`, `CNT-001`, `PDP-001`, `PDP-002`, `SCO-002`, `SCO-003`.

### Flow (summary)

```mermaid
flowchart LR
  homeNode[Home_or_nav] --> catalogue[Product_catalogue]
  catalogue --> pdp[Product_PDP]
```

---

## Journey 3 — Compare shortlisted products

**Primary persona:** Commissioner evaluating 2+ options.  
**Goal:** Side-by-side comparison on commissioning-relevant attributes.

### Happy path

| Step | Stage | Touchpoint | System / backstage |
|------|--------|------------|-------------------|
| 1 | Discover | User ticks **Add to compare** on a catalogue card. Up to three products, all for the same condition. | [`CompareBasketProvider`](../components/CompareBasketProvider.tsx), [`components/CompareCheckbox.tsx`](../components/CompareCheckbox.tsx). |
| 2 | Appraise | User opens **`/compare`**. Each product is one column, using NHS width classes. | [`components/compare/CompareNarrativeTables.tsx`](../components/compare/CompareNarrativeTables.tsx), [`docs/COMPARE_CONTENT_MAP.md`](COMPARE_CONTENT_MAP.md). |
| 3 | Appraise | User resolves basket limits / URL or storage rules per implementation. | Client state + acceptance doc. |

### Emotional curve (hypothesis)

**Efficiency** if matrix answers the question → **friction** if limits or missing cells block the task.

### Pain points and risks

| Area | Notes |
|------|--------|
| QA | Several acceptance checks in [`compare-page-acceptance.md`](compare-page-acceptance.md) still open — formal UAT needed. |
| Parity | Compare depends on consistent JSON fields across apps. |

### Opportunities

| Type | Idea |
|------|------|
| UCD | Task success studies; highlight “decision-critical” rows. |
| Programme | Tie compare dimensions to **ICB reporting standards** (**DTX-261**) when defined. |

### Traceability

`IA-006`, `CMP-001`, `CMP-002`, basket behaviour under catalogue/compare (`CAT-*`).

### Flow (summary)

```mermaid
flowchart LR
  catalogueOrPdp[Catalogue_or_PDP] --> basket[Compare_basket]
  basket --> comparePage[Compare_page]
```

---

## Journey 5 — Express interest (procurement-oriented)

**Primary persona:** Named profile commissioner (demo) or any signed-in user with modal access.  
**Goal:** Signal interest in a product to move toward procurement — **without** a full HS-hosted case workflow today.

### Happy path

| Step | Stage | Touchpoint | System / backstage |
|------|--------|------------|-------------------|
| 1 | Appraise | User reads PDP (evidence, commercial summary, integrations). | PDP sections. |
| 2 | Decide / act | User opens **Get commissioning support**, then **Express interest**, and works through the pages under `/apps/[slug]/express-interest`. | [`app/apps/[slug]/express-interest/`](../app/apps/[slug]/express-interest/). |
| 3 | Decide / act | User submits intent per UX (prototype may **not** persist case or integrate to finance). | **Epic:** full procurement **may sit outside** HS env in Alpha. |

### Emotional curve (hypothesis)

**Interest** on strong PDP → **clarity** if next steps explained → **distrust** if submit feels like a “black hole” with no case ID.

### Pain points and risks

| Area | Notes |
|------|--------|
| Workflow gap | No end-to-end procurement, approvals, or audit trail in prototype — Alpha DoD partial. |
| Expectations | Users may believe submission triggers NHS finance or supplier fulfillment. |

### Opportunities

| Type | Idea |
|------|------|
| UCD | Explicit post-submit messaging (what happens in Beta vs production). |
| Programme | Case IDs, integration to commercial/ops (**DTX-533**), supplier engagement (**DTX-557**), **DTX-531**. |
| Service design | Map handoff to ICB governance and supplier onboarding outside HS. |

### Traceability

`PDP-005`, `ROL-004`, `SCO-001` (prototype positioning).

### Service blueprint slice

| Lane | Commissioner | Organisation |
|------|--------------|--------------|
| **Frontstage** | Reads PDP, completes EOI | Receives signal (future: email, CRM, case tool) |
| **Backstage** | Prototype UI + optional client submit | JSON profiles; *no persisted case in repo baseline* |
| **Other systems** | *Future:* supplier APIs, contract tools, NICE evidence **DTX-562** | Governance for onboarding |

### Flow (summary)

```mermaid
flowchart LR
  pdpNode[PDP] --> readEvidence[Read_evidence]
  readEvidence --> eoiModal[Expression_of_interest]
  eoiModal --> nextSteps[Next_steps_programme]
```

---

## Journey 7 — Cookies / transparency (public)

**Primary persona:** Unauthenticated visitor (or anyone checking privacy).  
**Goal:** Understand cookies, analytics (e.g. Hotjar), and controls before or aside from sign-in.

### Happy path

| Step | Stage | Touchpoint | System / backstage |
|------|--------|------------|-------------------|
| 1 | Orient | User opens **`/cookies`** without login. | Public route in [`middleware.ts`](../middleware.ts). |
| 2 | Orient | User reads explanations; may use reset/control patterns on page. | [`app/cookies/page.tsx`](../app/cookies/page.tsx). |

### Emotional curve (hypothesis)

**Low arousal** — builds **trust** if clear and proportionate; **scepticism** if analytics feel unexplained.

### Pain points and risks

| Area | Notes |
|------|--------|
| IG | Prototype copy ≠ DPO-approved production text. |

### Opportunities

| Type | Idea |
|------|------|
| Content / IG | Production cookies policy + consent alignment ([`PRIV-*`](BA_REQUIREMENTS_BASELINE.md) in baseline). |
| UCD | Consent flows if analytics expand. |

### Traceability

`IA-009`, `PRIV-*`, `ROL-001`.

### Flow (summary)

```mermaid
flowchart LR
  visitor[Visitor] --> cookiesPage[Cookies_page]
  cookiesPage --> understood[Understand_storage]
```

---

## Research hooks (optional next steps)

| Theme | Suggested method |
|-------|------------------|
| Catalogue → PDP comprehension | Task-based usability; “find an app for [condition]”. |
| Compare utility | Success rate + time-on-task; validate row priority with ICBs. |
| Pricing / tariff clarity | Comprehension study vs **DTX-533** drafts. |
| Share / EOI expectations | Semi-structured interviews; avoid **false confidence** in workflow completeness. |

---

## Document control

| | |
|--|--|
| **Maintainer** | UCD / service design lead; sync when IA or auth behaviour changes. |
| **Pairing** | [`BA_REQUIREMENTS_BASELINE.md`](BA_REQUIREMENTS_BASELINE.md) for REQ IDs and Epic §14; [`USER_FLOWS.md`](USER_FLOWS.md) for screen-level flows. |

*End of user journey maps v1.0.*
