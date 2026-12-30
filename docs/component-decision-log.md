# Component decision log

Custom components justified where NHS.UK frontend does not meet commissioner decision-support needs.

| ID | Component | Need | NHS alternative considered | Owner | Review |
|----|-----------|------|---------------------------|-------|--------|
| C-01 | LocalContextSelector | Inline geography + baseline control | Select + hint text | Prototype team | Jun 2026 |
| C-02 | EvidenceLabel | Controlled evidence classification | Tags + inset text | Clinical evidence | Jun 2026 |
| C-03 | ImpactMetric | Metric with assumptions and provenance | Summary list | Benefits | Jun 2026 |
| C-04 | BenefitStack | Separate benefit categories | Table | Benefits | Jun 2026 |
| C-05 | PathwayChangeMap | Before/after pathway with text equivalent | Details + lists | Service design | Jun 2026 |
| C-06 | AssurancePassport | Domain status grid | Summary list + tags | Assurance | Jun 2026 |
| C-07 | CommercialReadiness | Route + buyer pack status | Inset text | Commercial | Jun 2026 |
| C-08 | ScenarioControls | Scenario toggle with linked recalculation | Radios | Benefits | Jun 2026 |
| C-09 | CommissioningCaseTracker | Case stage + next action | Task list pattern | Operations | Jun 2026 |
| C-10 | Text colour | Blue reserved for interactive text; headings/KPIs use NHS black | `--text-primary` for static text | UX | Jul 2026 |
| C-11 | Tags / badges | Softer status labels; GOV.UK Tag style (tinted bg, same-hue dark text, regular weight, no border) adopted for `.badge` and `.nhsuk-tag` | NHS Tag (bordered, bold) | UX | Jul 2026 |
| C-12 | PathwayDiagram | One before/after pathway diagram for the PDP, the supplier portal preview and the pathway editor; NHS Tags mark new and changed steps, NHS Details holds the generated text version | Details + lists (C-05) | Service design | Nov 2026 |
| C-13 | AddAnotherList | Suppliers add, remove and reorder repeating items (pathway steps, publications, case studies, sites, prerequisites). Adapted from the MoJ "Add another" pattern: NHS fieldset per item, NHS secondary buttons, focus moves to the new or moved item | None in NHS or GOV.UK; one long textarea per list | Supplier portal | Nov 2026 |
| C-14 | PathwayStepsEditor | Build a treatment pathway step by step and mark each new-pathway step Unchanged, Changed or New. Built on AddAnotherList with NHS Text input and inline NHS Radios | Bulleted textarea, which cannot drive the diagram | Supplier portal | Nov 2026 |
| C-15 | GuidanceSideNav | One side navigation component for Guidance and resources, in two levels (trial, December 2026): the first page lists the groups, other pages list the pages in their group. Styled with `hs-on-this-page`; the product pages on this branch use the NHS Contents list instead; below 1024px it sits in an NHS Details component. Not sticky | None: neither `nhsuk-frontend` nor `govuk-frontend` publishes a side navigation | Prototype team | Jun 2027 |
