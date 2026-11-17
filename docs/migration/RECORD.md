# NHS HealthStore design-system rebuild

Record of the rebuild onto `nhsuk-frontend` 10.7.2 and `govuk-frontend` 6.6.0. Written for designers, accessibility specialists and assessors.

Baseline commit: `813e42a` (16 November 2026), branch `beta_v1`. Rebuild branch: `ds-rebuild`.

Phase 0 recorded the baseline. Phase 1 has replaced the page shell. The screens inside it have not been rebuilt yet.

## 1. Summary

The Commissioning Store is being rebuilt so every screen uses NHS.UK frontend, and GOV.UK Frontend only where NHS has no component.

Installed for the rebuild: `nhsuk-frontend` 10.7.2 and `govuk-frontend` 6.6.0. Next.js 16.1.7 and React 19.2.3 are unchanged.

The baseline, before that package change, used `nhsuk-frontend` 9.6.4, `nhsuk-frontend` 10.6.1 under the name `nhsuk-frontend-v10`, `govuk-frontend` 6.3.0 and Tailwind CSS 4. Those are no longer installed. The old files are in `archive/2026-11-ds-rebuild/`.

## 2. Decisions

Agreed by the owner on 16 November 2026. These are not being reopened.

| # | Subject | Decision |
| --- | --- | --- |
| D1 | Main call to action | Official blue NHS button, class `nhsuk-button--brand`. The green default button is not used for main actions. |
| D2 | Tags | Official NHS Tag, with no colour override. |
| D3 | Tailwind | The package is removed. Class names may remain, doing nothing, inside the AI advisor code that is left untouched. |
| D4 | Modals | `ui/Modal` and `ClearDataModal` become their own pages: a confirm page, then the action. |
| D5 | Toasts | A dismissible NHS notification banner in the page. The dismiss control is an exception, because neither design system ships one. |
| D6 | AI advisor | Out of scope. It is not mounted in the rebuilt shell, and its feature flag stays off. |
| D7 | Back to top | The floating button is removed. |
| D8 | Font | Keep self-hosted Frutiger Regular and Bold in `public/fonts`, with Arial as the fallback. Archive the unused Light file. |
| D9 | Reference sites | Update `public/DS`, `public/templates` and `public/sitemap` from the rebuilt product. Archive old material. Do not delete it. |
| D10 | React components | Thin wrappers in `components/nhsuk` and `components/govuk`, one per component, checked against the package fixtures. |
| D11 | Charts and diagrams | Kept as exceptions, redrawn with NHS colour, type and spacing, each with a table or text equivalent. |
| D12 | Figma capture script | The script tag in `app/layout.tsx` stays. It is a third-party script. |
| D13 | GOV.UK palette black | Accepted by the owner on 16 November 2026. `#0b0c0c` stays where GOV.UK reads palette black, because `$govuk-palette` is not a setting. Logged as E1 in `docs/migration/EXCEPTIONS.md`. |

No new decisions yet.

## 3. Change log by screen

No screen has been rebuilt. The inventories below are the "before" list.

## 4. Change log by file

No files archived yet. The archive will be `archive/2026-11-ds-rebuild/`.

## 5. Provenance register

| Wrapper | Package | Fixture the test uses |
| --- | --- | --- |
| Skip link, Header, Footer | nhsuk-frontend 10.7.2 | default, and the header and footer fixtures named in `shell.test.tsx` |
| Button, Tag, Inset text, Warning callout, Details, Back link, Action link, Breadcrumb, Contents list, Error summary, Notification banner, Panel, Do and don't list | nhsuk-frontend 10.7.2 | default |
| Input | nhsuk-frontend 10.7.2 | default, and "with error message, without heading" |
| Password input | nhsuk-frontend 10.7.2 | default, and "with error message, without heading" |
| Radios, Checkboxes | nhsuk-frontend 10.7.2 | default |
| Hint, Fieldset, Textarea, Select, Date input, Character count, File upload, Search input | nhsuk-frontend 10.7.2 | default |
| Summary list | nhsuk-frontend 10.7.2 | default, and "with actions" |
| Table, Tabs, Task list, Pagination, Hero, Images | nhsuk-frontend 10.7.2 | default |
| Card | nhsuk-frontend 10.7.2 | clickable, secondary |
| Phase banner, Cookie banner | govuk-frontend 6.6.0 | default. Cookie banner also uses "client-side implementation" |

Screens rebuilt onto these wrappers so far: cookies, page not found, gate, about, the resource library, funding, and the shared frames for the catalogue, home, product pages, compare, expression of interest and the supplier portal. The shell supplies the width container and `<main>`, so those screens no longer add a second one. Breadcrumbs stay inside `<main>` because the App Router renders the page as the shell's children. Catalogue filters, product section bodies, compare tables, and the expression-of-interest and portal form controls are still the previous components.

## 6. GOV.UK register

| Component | Why NHS is not used | Settings |
| --- | --- | --- |
| Phase banner | The NHS environment banner names a deployment environment, such as development or test. This service is showing that it is in alpha. | Colours, type and spacing from `app/styles/govuk.scss`. Palette black is exception E1. |
| Cookie banner | NHS has no cookie banner. | Same stylesheet. The product uses the question message, then the accepted or rejected confirmation, with the existing local-storage choice. |

## 7. Exclusions register

| Element | Was | Now | Reason | User impact | Decision |
| --- | --- | --- | --- | --- | --- |
| GOV.UK palette black | `#0b0c0c` from `govuk-colour("black")` | Still `#0b0c0c` on accordion hover, secondary GOV.UK button text and the grey tag | `$govuk-palette` is not `!default` | Those three stay GOV.UK black. Focus, links and brand are NHS colours. | D13, E1 |
| Notification banner dismiss | A button after the banner message | `nhsuk-button nhsuk-button--secondary nhsuk-button--small`, text "Dismiss this message" | Neither package ships a dismiss control | Focus moves to the page heading. The banner is not on a timer. | D5, E2 |

## 8. Custom values register

Empty until `app.scss` exists. The baseline `app/globals.css` is the source of the values that must disappear or be registered.

## 9. Accessibility register

No automated accessibility run on the rebuilt product yet. Baseline accessibility trees will be stored next to the screenshots in `docs/migration/baseline/`.

Needs a human, and is not marked as passed:

- Screen readers: NVDA with Firefox, JAWS with Chrome, VoiceOver with Safari on macOS and iOS, TalkBack with Chrome.
- Voice control and screen magnification.
- Content review of any strings added during the rebuild.
- Design review of the decisions and exceptions.
- Confirmation that the Frutiger licence covers self-hosting on the deployment domains (D8).
- Usability testing of journeys whose interaction changes (modals to pages, toasts to banners, compare).

## 10. Content added

None yet.

## 11. Open items

- Review the dismissible notification banner when either design system ships a dismiss control (D5).
- The AI advisor has no styles once Tailwind and `globals.css` are removed, and cannot be switched on until it is rebuilt (D6).
- Form error states, the signed-in header, the alpha-line deployment and the AI advisor switched on are not in the first baseline capture. See `PROGRESS.md`.

## Screen inventories

Shared chrome, from `components/AppShell.tsx` and `components/Nav.tsx`, on every page except the gate:

- Skip link, "Skip to main content", target `#main-content`.
- Header with the NHS logo, service name HealthStore, and navigation: About, Product catalogue, Comparison tool (the count is shown when the basket is not empty), Funding index, Resource library. AI Advisor is added only when auth is on and the advisor flag is on. In the supplier portal the links are Dashboard, Product management, Published pages.
- One `main` with `id="main-content"`.
- Footer links: Cookies, Supplier portal, and on portal pages a "Clear data" button. "Manage data" appears only when auth is on. Copyright line: "NHS HealthStore — prototype based on publicly available information as of March 2026."
- A back-to-top control (D7 removes this later).
- Cookie banner when `NEXT_PUBLIC_ALPHA_LINE` is unset and no choice is stored under `healthstore_analytics_consent`.
- Toasts are mounted but empty until an action fires one.

The baseline server has authentication off, the alpha line off and the AI advisor off.

### Home `/`

- Purpose: public landing page. Pattern: campaign / hub, not a content page.
- Title: "NHS HealthStore" (the root layout default). Heading: "Enabling the self-management of long-term health conditions".
- Regions: NHS hero with a two-thirds text column and a one-third illustration ("Person using a health app at home with their dog"); then "What the NHS HealthStore addresses"; "How it works"; "Conditions and pathways we currently support"; case studies.
- Interactive: "About the NHS HealthStore" goes to `/about`. Cards in the storytelling and case-study bands are links. Header, footer and cookie banner as in the shared chrome.
- States: first load shows the cookie banner and an empty compare basket. The 16 November 2026 capture at 1280px shows the banner, the hero, three storytelling sections and case studies. At 320px the same page is cut off on the right, so the baseline already scrolls sideways. Accepted and rejected cookie choices hide the banner. A compare count changes the header link text. JavaScript off leaves the server-rendered hero and sections; the cookie banner is client-rendered and will be absent. There is no empty or error state. Auth off hides the AI advisor and "Manage data".
- Conditional content: news and campaigns are loaded but not rendered (`HomePublicContent` ignores them). Case studies render only when the content file has entries.
- Hidden text: illustration `alt` as above. Section headings have ids used as labels.

### About `/about`

- Purpose: explain what the store does. Pattern: content page.
- Title is not set on the page, so it stays "NHS HealthStore". The visible breadcrumb label is "How it works", which does not match the h1.
- Heading: "How the NHS HealthStore helps".
- Regions: breadcrumb, lede, then sections Assurance support, Accountability stays local, Impact modelling, Commercial route, What we broker (a bulleted list).
- Interactive: breadcrumb home link, plus shared chrome. No form.
- States: cookie banner and compare basket only. No page-specific empty, error or success state.
- Hidden text: none beyond the shared chrome.

### Cookies `/cookies`

- Purpose: explain analytics storage. Pattern: content page.
- Title: "Cookies — NHS HealthStore". Heading: "Cookies".
- Regions: breadcrumb, lede, "Cookie choice (browser storage)", "Analytics (Hotjar)", "Change your mind" with a button that clears the stored choice and reloads.
- Interactive: the reset button. It is the only control on the page.
- States: banner shown when no choice is stored; banner hidden when the choice is `analytics` or `rejected`. After reset, the banner returns. No form errors.
- Hidden text: section headings are labelled by their ids.

### Funding `/funding`

- Purpose: list funding opportunities. Pattern: content page with a directory.
- Title: "Funding index — NHS HealthStore". Heading: "Funding index".
- Regions: breadcrumb, lede, an unheaded list of open, upcoming and periodic funds, then "Closed (confirm current status)" with a count badge when any fund is closed.
- Interactive: each fund card links to its detail. There is no separate fund URL in the route list; the cards expand or link inside the page component `FundingDirectoryCard`.
- States: a section is omitted when that status group is empty. No loading or error state; data comes from `content/funding/funding.json`.
- Hidden text: the active list is `aria-label="Funding opportunities"`. The closed count is visible text, coloured with a custom badge (`#7A4800`), so colour is not the only signal.

### Gate `/gate`

- Purpose: shared password before the rest of the prototype. Pattern: standalone form. No site header navigation and no footer. The page still has a skip link and a `main`.
- The page paints its own NHS-style header (logo and "HealthStore") inside the page, with inline styles. Heading: "This is a private prototype".
- Interactive: password field "Password" (`autocomplete="current-password"`) and a Continue button. Empty submit shows "Enter the password". A wrong password shows "The password is not correct". A network failure shows "Unable to connect. Try again." The button label becomes "Checking…" and is disabled while the request runs.
- States: first load, empty-field error, wrong-password error, connection error, success (redirects to `next` or `/`). Middleware sends an unlocked browser away from `/gate` to `/`. JavaScript off: the page is a client component, so the form does not run.
- Hidden text: the error message prefixes "Error:" with the NHS visually hidden string. The error summary uses `role="alert"`.

### Page not found

- Purpose: missing URL. Pattern: NHS "Page not found".
- Title: "Page not found — NHS HealthStore". Heading: "Page not found".
- Regions: short explanation, then a link. On a portal URL the link is "Supplier portal dashboard". Elsewhere it is "Commissioning Store homepage".
- Captured at `/this-page-does-not-exist`, which is not a real page.
- States: the link target depends on the path. No form.

#### Catalogue `/catalogue`

- Purpose: choose a care pathway. Pattern: hub.
- Title: "Product catalogue — NHS HealthStore". Heading: "Product catalogue".
- Regions: breadcrumb, lede "Browse digital therapeutics by pathway and condition.", "Care pathways" as a card group of conditions that have products, a "See all products in the catalogue" link with the product count, then "Pathways and conditions coming to the NHS HealthStore soon" for conditions with no products. Those cards are not links and say "Coming soon".
- Interactive: each available pathway goes to `/catalogue/digital-therapeutics?condition={id}`. A `condition` or `q` query on `/catalogue` itself redirects to the digital therapeutics URL.
- States: the coming-soon section is omitted when every condition has a product. Cookie and compare states change the chrome only. No form error.
- Hidden text: card descriptions include the product count.

### Digital therapeutics `/catalogue/digital-therapeutics`

- Purpose: the filterable product list. Pattern: catalogue.
- Title: "Digital therapeutics — NHS HealthStore". Heading: "Digital therapeutics".
- Regions: breadcrumb (Product catalogue, Digital therapeutics), a one-third filter column and a two-thirds result list. There is no search box. The `q` query is accepted by the hub redirect and then ignored.
- Filter column: a "Filter" button that opens the panel on small screens (`aria-expanded`, `aria-controls`). From tablet the panel is always open and the button is hidden. Inside, two disclosures, collapsed by default: Condition (radios, legend visually hidden) and Supervision model (checkboxes, legend visually hidden). "Apply filters" commits the draft. "Clear filters" appears only when a draft filter is set. Applying a condition updates the URL. Supervision stays in the page and is not written to the URL.
- Results: "{n} results", then removable pills "Remove {label} filter" when a filter is applied. Each product is a card: decorative logo (empty alt), product name linking to the product page, supplier, summary, condition and supervision tags, "View product details", and add or remove from comparison. A market-preview product is excluded. An NHSE £125k tag appears on eligible products other than CliniTouch.
- Empty state: inset text "No apps match your filters", with visually hidden "Information:".
- Status text "{n} of {total} apps" is in a polite live region with class `sr-only`.
- States: no filters, one condition, supervision, no matches, compare empty, one and full.

### Comparison tool `/compare`

- Purpose: compare up to four products from the same condition. Pattern: tool.
- Title: "Comparison tool — NHS HealthStore". Heading: "Comparison tool".
- Regions: breadcrumb, explanation, "Compared condition: None" or the shared condition name, then either an empty message with "Go to product catalogue" or the comparison tables.
- Interactive: "Clear all" when at least one product is selected. Each selected product can be removed from the tables. `?ids=` writes those ids into the basket.
- States: empty (no Clear all, empty message), one product, four COPD products (mycopd, luscii, copdhub, wellinks). A skeleton with no text is the Suspense fallback and is not the normal first paint.
- Hidden text: none on the empty state beyond the shared chrome.

### Resource library and articles

- Hub `/resources`. Title "Resource library — NHS HealthStore". Heading "Resource library". Six cards. Five go to section hubs. "Long-term management of a DTx" points at `#` and does not open a page.
- Section hubs list their articles as cards. Headings match the metadata titles already listed in the route grep of `app/resources`.
- Articles use `GuidanceArticle`: breadcrumb (Resource library, section, article), one h1, body in a two-thirds column. Some articles include a table with a caption, or a do and don't list. No forms. Cookie and compare states affect the chrome only.

### Supplier portal dashboard `/supplier-portal`

- Purpose: entrance to the portal. Pattern: hub. The sample supplier is Aurora Health Limited. There is no sign-in wall while the prototype keeps answers in the browser.
- Title: "Dashboard — HealthStore Supplier portal". Heading: "Dashboard", with caption "Aurora Health Limited".
- Regions: lede, an attention list in the two-thirds column, then cards for Company information, Product management, Published pages, Contact and Account management. The "Portal sections" heading is visually hidden.
- Interactive: the five cards, plus the footer "Clear data" button that wipes portal storage and goes to sign-in.
- States: attention list content depends on browser storage. First load, with empty storage, is the captured state. Signed-in versus signed-out does not apply while auth is off.

### Product pages

Captured for myCOPD, Luscii, myHeart, and Sleepio (the sparse product). Every other file in `content/apps` uses the same templates. A product with no curated narrative has an overview only; section URLs 404.

Overview `/apps/{slug}`:

- Purpose: decide whether to read on or ask for commissioning support. Pattern: product hub.
- Title: "{product name} — NHS HealthStore". Heading: the product name, with the supplier as a caption under it.
- Regions, in order: breadcrumb (Product catalogue, Digital therapeutics, product), contents list in the one-third column when the product has sections, then in the two-thirds column a market-preview warning when the product is not available to commission, logo, condition and supervision tags, lede, "Get commissioning support" (omitted for a market preview and for Luscii's summary overview), add-or-remove comparison control, alerts when present, commissioning snapshot or the short section summaries.
- Interactive: contents links, the commissioning-support link to `/apps/{slug}/express-interest`, the comparison control (label changes between add and remove; it does not add a product from a different condition).
- States: compare empty, one, and full (four). Market preview (Wellinks is the example in content, not in this capture set). Missing slug is the not-found page. Cookie banner on first load.
- Hidden text: logo alt is "{product name} logo". The market-preview warning prefixes "Important:" in visually hidden text, and uses `role="text"` on the warning label. That role is invalid and is listed for removal in the plan.

Section pages `/apps/{slug}/{section}`:

- Same frame and contents list. Breadcrumb adds the section name. Title: "{section} — {product} — NHS HealthStore".
- How it helps: the problem, then how the product helps (the second block is omitted for a market preview). Heading is the section name, caption is the product.
- Local impact and value: local impact figures and narrative. Shown in full for the demo commissioner context.
- Funding levers: linked funds. Omitted content when the product has none.
- Assurance, procurement, get commissioning support, and resources: one section, and that section's heading is the page h1.
- Implementation: implementation plus interoperability.
- Peer and patient experience: NHS experience when the product has sites, then publications unless it is a market preview.
- Old URLs redirect: the-problem, local-impact, local-value-worth, nhs-experience, how-to-buy. Confirmed on 16 November 2026 for myCOPD.

### Expression of interest

Captured on myCOPD. The same seven pages exist for every product. One thing per page. The journey is kept in the browser, so a later step opened on its own redirects back until the earlier answers exist.

- `/express-interest`. Heading "Express interest in {product}". Inset text says this is not a purchase. Continue goes to details. Back goes to the product.
- `/verify`. Heading "Verify your email". On a fresh visit it redirects to details, because details are not complete. The code field errors with "Enter the correct one-time code". Resend has a 30 second cooldown. The prototype code is in the page copy.
- `/details`. Contact details. Empty fields error. Continues to verify.
- `/support`. Redirects to details, then verify, until those are done. Then the support question.
- `/timing`. Same guard. Then timing, then check your answers.
- `/check-answers`. Summary of the answers with Change links. Cannot be submitted until the journey is complete.
- `/confirmation`. Only after a real submit; otherwise it redirects to the start. Success shows the reference.

Hidden text on the start page: the inset prefixes "Information:".

### Supplier portal templates

Fifty URLs are in the capture list. They share these patterns. First load is empty browser storage, so check-answers and confirmation pages redirect back to the task list or the hub. That redirect is the first-load state, not a bug.

- Dashboard, product management, onboarding list, manage list, published list, statuses, account, contact: hub or index, heading as set in the page metadata.
- Sign-in: password form. The prototype treats the visitor as signed in once storage says so, and then redirects away from sign-in.
- Company, onboarding, and manage-product questions: one question per page, back link, continue. An unanswered question errors on continue. The first question of each onboarding and manage task is captured; later steps are the same template.
- Check your answers: summary list with Change links. First load redirects away when nothing is ready to submit.
- Confirmation: panel-style success, only immediately after submit. First load redirects away.
- Published product sections: one editor per section for BreatheWell COPD. Preview opens the product page content.

Footer on every portal page adds "Clear data", which wipes portal storage and goes to sign-in.

## Route-by-route inventory

Taken from the page files on 16 November 2026. Each article is a content page: breadcrumb, one h1 (the article title), body in a two-thirds column, no form. Section hubs are card lists. Supplier questions are one page each; a later step is the same template as the first question of that task. Conditional questions are omitted until the earlier answer shows them.

## Resource articles
- `/resources/after-appointment/clinical-responsibility`. Title: Clinical responsibility — NHS HealthStore. No h2. Prose only.
- `/resources/after-appointment/continued-access-to-alternative-care`. Title: Continued access to alternative care — NHS HealthStore. No h2. Prose only.
- `/resources/after-appointment`. Title: After a patient appointment — NHS HealthStore. No h2. Contains: list.
- `/resources/during-appointment/clinical-software-integration`. Title: Integration with clinical software — NHS HealthStore. Sections: Prescribing via DM+D; Communications via the NHS App and onboarding journey. Prose only.
- `/resources/during-appointment/how-dtx-improve-outcomes`. Title: How digital therapeutics (DTx) improve patient outcomes — NHS HealthStore. Sections: Supporting behaviour changes over time; Building confidence to self-manage; Extending the reach of a clinical programme; Reducing pressure on services. Prose only.
- `/resources/during-appointment/overcoming-barriers`. Title: Overcoming barriers to using digital therapeutics (DTx) — NHS HealthStore. Sections: Assessing a patient's digital capabilities; Using in-person help to support adoption; Working with local partners and third-sector organisations. Contains: list.
- `/resources/during-appointment`. Title: During the appointment — NHS HealthStore. No h2. Contains: list.
- `/resources/during-appointment/what-is-expected-of-patients`. Title: Make it clear what is expected of patients and keep it simple — NHS HealthStore. No h2. Prose only.
- `/resources/during-appointment/why-nhs-england-advocates-dtx`. Title: Why NHS England is an advocate of digital therapeutics (DTx) — NHS HealthStore. No h2. Contains: list.
- `/resources/guidance/dtx-evidence`. Title: Evidence of digital therapeutics (DTx) success — NHS HealthStore. No h2. Contains: table.
- `/resources/guidance/local-partners-digital-inclusion`. Title: Utilising local partners and third-sector organisations to help deliver digital inclusion work — NHS HealthStore. No h2. Contains: list.
- `/resources/guidance/nhs-10-year-health-plan`. Title: Alignment with The NHS 10-Year Health Plan — NHS HealthStore. No h2. Contains: list.
- `/resources/guidance`. Title: Training and guidance — NHS HealthStore. No h2. Contains: list.
- `/resources/guidance/targeted-human-support`. Title: Using targeted human support to enable digital inclusion — NHS HealthStore. No h2. Contains: do and don't list.
- `/resources/guidance/understanding-digital-capabilities`. Title: Find ways of understanding patients' digital capabilities — NHS HealthStore. No h2. Contains: do and don't list.
- `/resources/preparing-to-recommend/case-studies-and-best-practice`. Title: Case studies and best practice — NHS HealthStore. No h2. Prose only.
- `/resources/preparing-to-recommend/clinician-onboarding-guidance`. Title: Clinician onboarding guidance — NHS HealthStore. No h2. Prose only.
- `/resources/preparing-to-recommend/embedding-dtx-into-a-pathway`. Title: Embedding digital therapeutics (DTx) into a service or pathway — NHS HealthStore. No h2. Contains: do and don't list.
- `/resources/preparing-to-recommend/identifying-suitable-patients`. Title: Identifying suitable patients for digital therapeutics (DTx) inclusion — NHS HealthStore. No h2. Contains: list.
- `/resources/preparing-to-recommend/introducing-dtx-to-patients`. Title: How to introduce digital therapeutics (DTx) to your patients — NHS HealthStore. Sections: Language to use; Digital therapeutics as an integral part of treatment. Contains: table, list.
- `/resources/preparing-to-recommend`. Title: Preparing to recommend a DTx — NHS HealthStore. No h2. Contains: list.
- `/resources/preparing-to-recommend/using-nhs-healthstore`. Title: Using NHS HealthStore — NHS HealthStore. Sections: Start using NHS HealthStore; A simplified NHS HealthStore workflow; Clinical and information governance. Contains: image, list.
- `/resources/preparing-to-recommend/what-the-nhs-healthstore-is`. Title: What The NHS HealthStore is — NHS HealthStore. Sections: For commissioners; For clinicians; For patients; For suppliers. Contains: list.
- `/resources/prior-to-appointment/ardens-templates`. Title: Ensuring Ardens templates are updated to include digital therapeutics (DTx) — NHS HealthStore. No h2. Contains: list.
- `/resources/prior-to-appointment`. Title: Prior to patient appointment — NHS HealthStore. No h2. Contains: list.
- `/resources/prior-to-appointment/patient-challenges`. Title: Recognition of the challenges patients might have — NHS HealthStore. No h2. Contains: list.
- `/resources/prior-to-appointment/self-management-and-remote-care`. Title: What we mean by Self-management, Remote Management and Remote Monitoring — NHS HealthStore. Sections: Self-management; Remote Management; Remote Monitoring (the virtual ward — a grouping of virtually monitored patients). Contains: list.

## Supplier questions
### Product details
Task A Product details (`/supplier-portal/products/onboard/{formId}/product-details` and the same task under manage).
1. A2 What is the name of your product? (text).
2. A3 Which version number of your product is this form for? (text).
3. A4 What type of product is it? (radios).
### Value proposition
Task B Value proposition (`/supplier-portal/products/onboard/{formId}/value-proposition` and the same task under manage).
1. B1 What is the product's intended use? (radios).
2. B2 Describe what it is designed to do and how it is expected to be used? (textarea).
3. B3 Describe the intended users and proven benefits, and confirm if and how those benefits have been validated (textarea).
4. B4 Can you provide information about the data flow between the product and the health IT system? (radios).
5. B4 Upload your journey maps and data flows (upload). Shown only when an earlier answer matches.
### Assessed standards
Task C1 Clinical safety (`/supplier-portal/products/onboard/{formId}/clinical-safety` and the same task under manage).
1. Establishing that your product is clinically safe to use. (info).
2. C1.1.1 Does your product qualify as software or AI as a medical device under UK MDR 2002? (radios).
3. C1.1.1 Upload your Pre-acquisition questionnaire (PAQ) (upload). Shown only when an earlier answer matches.
4. C1.1.2 Product classification — What is your product classified as? (radios). Shown only when an earlier answer matches.
5. C1.2 Is your product designed to support or manage real-time or direct care? (radios). Shown only when an earlier answer matches.
6. C1.2.1 Explain why the product is out of scope of DCB0129 (textarea). Shown only when an earlier answer matches.
7. C1.2.2 DCB0129 Compliance — Have you undertaken clinical risk management activities complying with DCB0129? (radios). Shown only when an earlier answer matches.
8. C1.2.2 You must undertake clinical risk management activities complying with DCB0129 before you can continue. (blocked). Shown only when an earlier answer matches.
9. C1.2.3 Can you provide your clinical risk management system document? (radios). Shown only when an earlier answer matches.
10. C1.2.3 Upload your clinical risk management system document (upload). Shown only when an earlier answer matches.
11. C1.2.4 Can you provide your Clinical Safety Case Report? (radios). Shown only when an earlier answer matches.
12. C1.2.4 Upload your Clinical Safety Case Report (upload). Shown only when an earlier answer matches.
13. C1.2.4 Can you provide your Hazard Log? (radios). Shown only when an earlier answer matches.
14. C1.2.4 Upload your Hazard Log (upload). Shown only when an earlier answer matches.
15. C1.2.5 Provide details of your Clinical Safety Officer (CSO) (fields). Shown only when an earlier answer matches.
Task C2 Data protection (`/supplier-portal/products/onboard/{formId}/data-protection` and the same task under manage).
1. Establishing that your product collects, stores and uses personal data in compliance with UK GDPR. (info).
2. C2.1 Compliance with the annual Data Security and Protection Toolkit (DSPT) assessment — Are you compliant with the annual DSPT assessment? (radios).
3. C2.1 You must be compliant with the Data Security and Protection Toolkit (DSPT) (blocked). Shown only when an earlier answer matches.
4. C2.2 Does the product process personal data or data about deceased individuals? (radios).
5. C2.2.1 Can you provide evidence of current Information Commissioner's Office (ICO) registration? (radios). Shown only when an earlier answer matches.
6. C2.2.1 Upload evidence of your current Information Commissioner's Office (ICO) registration document (upload). Shown only when an earlier answer matches.
7. C2.2.1 What is the expiry date on your Information Commissioner's Office (ICO) Registration document? (date). Shown only when an earlier answer matches.
8. C2.2.2 Can you provide the Data Protection Impact Assessment (DPIA) for your product? (radios). Shown only when an earlier answer matches.
9. C2.2.2 Upload the Data Protection Impact Assessment (DPIA) for your product (upload). Shown only when an earlier answer matches.
10. C2.2.3 Provide your product's transparency information — How will you provide your transparency information? (radios). Shown only when an earlier answer matches.
11. C2.2.3 Upload a document that shows your product's transparency information (upload). Shown only when an earlier answer matches.
12. C2.2.4 Provide product terms and conditions regarding user data, an end user licence agreement (EULA) or equivalent — How will you provide your product's terms and conditions? (radios). Shown only when an earlier answer matches.
13. C2.2.4 Upload documentation for user data, an end user licence agreement (EULA) or equivalent (upload). Shown only when an earlier answer matches.
14. C2.2.5 Where does your product store and process data? (radios). Shown only when an earlier answer matches.
15. C2.2.6 Name the countries outside the UK where data is stored or processed (countries). Shown only when an earlier answer matches.
16. C2.2.6 Compliance safeguards (country-details). Shown only when an earlier answer matches.
Task C3 Technical security (`/supplier-portal/products/onboard/{formId}/technical-security` and the same task under manage).
1. Establishing that your product meets industry best practice security standards. (info).
2. C3.1 Can you provide a valid Cyber Essentials certificate? (radios).
3. C3.1 Upload a valid Cyber Essentials certificate (upload). Shown only when an earlier answer matches.
4. C3.1 What is the Cyber Essentials certificate expiry date? (date). Shown only when an earlier answer matches.
5. C3.2 Have you signed the Cyber Security Charter for Suppliers to the NHS? (radios).
6. C3.3 Can you provide an external penetration test summary report from the last 12 months? (radios).
7. C3.3 Upload an external penetration test summary report from the last 12 months (upload). Shown only when an earlier answer matches.
8. C3.4 Department for Science, Innovation and Technology (DSIT) and National Cyber Security Centre (NCSC) Software Security Code of Practice — Can you confirm your product adheres to the DSIT and NCSC Software Security Code of Practice? (radios).
9. C3.5 Do you have a plan for implementing multi-factor authentication (MFA) across all accounts? (radios).
10. C3.5.1 Confirm that all supplier accounts with privileged access to the product have multi-factor authentication (MFA) or equivalent? (radios).
11. C3.6 Have logging and reporting requirements been defined? (radios).
Task C4 Interoperability (`/supplier-portal/products/onboard/{formId}/interoperability` and the same task under manage).
1. Establishing how well your product exchanges data with other systems. (info).
2. C4.1 Does your product expose any APIs or integration channels for other health products? (radios).
3. C4.1.1 Confirm your APIs use international or industry standards for interoperability appropriate for the use case — List the standards relevant to the product's use case and explain why they are appropriate (textarea). Shown only when an earlier answer matches.
4. C4.1.2 Confirm your APIs follow GDS Open API guidance and are openly documented (radios). Shown only when an earlier answer matches.
5. C4.1.3 Provide details on how your APIs are documented and made available to third parties (textarea). Shown only when an earlier answer matches.
6. C4.2 Is your product intended to share or receive data from national or local care systems? (radios).
7. C4.2.1 Is your product capable of using an NHS number to identify patient data when exchanging data? (radios). Shown only when an earlier answer matches.
8. C4.2.2 Does your product integrate with the NHS Personal Demographics Service (PDS) or local systems to validate NHS numbers? (radios). Shown only when an earlier answer matches.
9. C4.2.3 Provide details on your current approach to correctly identifying patient records (textarea). Shown only when an earlier answer matches.
10. C4.2.4 If your product is used directly by patients, do you use NHS login to verify identity and authenticate users? (radios). Shown only when an earlier answer matches.
11. C4.2.5 If used by public health or social care, does the product support the DAPB3051 identity standard? (radios). Shown only when an earlier answer matches.
12. C4.2.6 Detail your authentication approach and data protection measures (textarea). Shown only when an earlier answer matches.
### Usability and accessibility
Task D Usability and accessibility (`/supplier-portal/products/onboard/{formId}/usability-accessibility` and the same task under manage).
1. D1.1 Can you provide information about how the product fits into existing systems such as care pathways or staff journeys? (radios).
2. D1.1 Upload care pathways or staff journey documentation (upload). Shown only when an earlier answer matches.
3. D1.2 Do you test your product with intended users to validate its useability? (radios).
4. D1.3 Accessible Information Standard — Have you read the Accessible Information Standard and considered its design requirement in regards to your product? (radios).
5. D1.4 Is your product a web or mobile application? (radios).
6. D1.4 Which digital platforms does your product support? (checkboxes). Shown only when an earlier answer matches.
7. D1.4.1 Web Content Accessibility Guidelines (WCAG) 2.2 — Does your product comply with WCAG 2.2 at level AA or higher? (radios). Shown only when an earlier answer matches.
8. D1.4.2 When do you plan to be compliant with Web Content Accessibility Guidelines (WCAG) 2.2? (textarea). Shown only when an earlier answer matches.
9. D1.4.3 Provide a link to your published accessibility statement — Provide a link to your published accessibility statement (text). Shown only when an earlier answer matches.
10. D1.5 What was your average service availability over the past 12 months? — What was your average service availability over the past 12 months? (text). Shown only when an earlier answer matches.
### Company information
Chapter Company details.
Chapter Relationship manager.
Chapter Care Quality Commission.
1. What is the name of your company? (text).
2. Does the company trade under a different name? (radios).
3. What is your trading name? (text). Shown only when an earlier answer matches.
4. What type of organisation is it? (radios).
5. In which country is your organisation registered? (text).
6. What is your UK Companies House registration, charity number or reference? (text).
7. What is the registered address of your company? (fields).
8. What is your company website? (text).
9. Who will be the relationship manager at your organisation? (fields).
10. Provide the relationship manager's contact information (fields).
11. Is your organisation required to register with the Care Quality Commission (CQC)? (radios).
12. When was your last CQC assessment? (date). Shown only when an earlier answer matches.
13. Upload your latest CQC report (upload). Shown only when an earlier answer matches.

## Phase 1 shell

The page shell now follows the NHS.UK frontend 10.7.2 page template.

- Skip link points at `#maincontent`.
- Header service name is "NHS Commissioning Store", or "HealthStore Supplier portal" inside the supplier portal. The logo and the name are one link, which is what the template does when they share a destination. The accessible name is built the way the template builds it, so it starts with "NHS" and then the service name.
- Navigation items are the same destinations as before. The AI advisor entry is not in the header.
- A GOV.UK phase banner, tag "Alpha", sits under the header. Its text is the previous sentence: "This is a new service. Help us improve it and give your feedback." NHS has an environment banner, which names a deployment environment such as development or test. This service is showing its phase, so the phase banner is the component that fits.
- Footer links are Cookies and Supplier portal, then the previous copyright sentence.
- Manage data and Clear data are not links yet. Decision D4 turns them into confirm pages in phase 3.
- Back to top is gone (D7).
- The AI advisor panel is not mounted (D6). Once Tailwind and `globals.css` were archived, that panel has no styles. It stays off.

GOV.UK settings that are `!default` in 6.6.0 and are set from NHS values: functional colours, font family, default font face, spacing points, type scale, gutter, focus width. `$govuk-palette` is not `!default`. That is why `#0b0c0c` remains in the compiled CSS. Details are in `docs/migration/PROGRESS.md`.
