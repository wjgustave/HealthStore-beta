# NHS HealthStore design-system rebuild

Record of the rebuild onto `nhsuk-frontend` 10.7.2 and `govuk-frontend` 6.6.0. Written for designers, accessibility specialists and assessors.

Baseline commit: `813e42a` (16 November 2026), branch `beta_v1`. Rebuild branch: `ds-rebuild`.

This document is being filled during phase 0. Screens have not been rebuilt yet.

## 1. Summary

The Commissioning Store is being rebuilt so every screen uses NHS.UK frontend, and GOV.UK Frontend only where NHS has no component. The current product is the baseline. Nothing in the interface has been replaced yet.

Versions in the baseline, before the package change in phase 1:

- `nhsuk-frontend` 9.6.4, plus `nhsuk-frontend` 10.6.1 under the name `nhsuk-frontend-v10`
- `govuk-frontend` 6.3.0
- Tailwind CSS 4
- Next.js 16.1.7, React 19.2.3

Target versions, not installed yet: `nhsuk-frontend` 10.7.2 and `govuk-frontend` 6.6.0.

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

No new decisions yet.

## 3. Change log by screen

No screen has been rebuilt. The inventories below are the "before" list.

## 4. Change log by file

No files archived yet. The archive will be `archive/2026-11-ds-rebuild/`.

## 5. Provenance register

Empty until wrappers and screens are rebuilt. The baseline still mixes NHS classes, custom `hs-*` classes, Tailwind utilities and inline styles.

## 6. GOV.UK register

Empty until the restyled GOV.UK stylesheet exists. The baseline uses a cookie banner and a phase banner, and the GOV.UK colour override does not take effect (plan section 4).

## 7. Exclusions register

Empty until something is removed. Planned exclusions are recorded as D4, D5, D6, D7 and D11 and will be copied here when they are carried out.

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

- Purpose: the filterable product list. Pattern: catalogue. Same page component family as the pathway hub's destination.
- Title: "Digital therapeutics — NHS HealthStore".
- States that must survive: no filters, one condition, a search, no matches, compare basket empty, one product and full (four). Adding a product changes the card action and the header count. Products that are not on the Commissioning Store stay out of this list.
- The detailed control list (search, filters, sort, card actions) is still to be copied from `CatalogueClient` once the screenshots are in.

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

## Routes still to inventory in full

The capture list is generated by `scripts/baseline-routes.mjs`. The templates above cover the product, expression-of-interest and portal patterns. Still to write from the screenshots, route by route: each resource article's body (tables, do and don't lists, images), the digital therapeutics filter controls, and each supplier question's exact label.

Catalogue and compare:

- `/catalogue` — "Product catalogue — NHS HealthStore". Search or condition query redirects to the digital therapeutics catalogue.
- `/catalogue/digital-therapeutics` — "Digital therapeutics — NHS HealthStore".
- `/compare` — "Comparison tool — NHS HealthStore". Empty basket, one product, and four products are separate states. A skeleton is the Suspense fallback.

Resources, 28 pages. Hub heading "Resource library". Five section hubs: Training and guidance, Preparing to recommend a DTx, Prior to patient appointment, During the appointment, After a patient appointment. The hub also shows "Long-term management of a DTx" with `href="#"`, so that card does not go anywhere. The 22 articles use the titles in their `metadata`.

Products. Overview and nine sections for mycopd, luscii, myheart, and sleepio (the sparse product). Sections: how-it-helps, local-impact-and-value, funding-levers, assurance, implementation, peer-and-patient-experience, procurement, get-in-touch, resources. The same templates exist for every other file in `content/apps`. Old section URLs redirect: the-problem, local-impact, local-value-worth, nhs-experience, how-to-buy.

Expression of interest, captured on mycopd: express-interest, verify, details, support, timing, check-answers, confirmation.

Supplier portal, 50 captured URLs: the static portal pages, Respira CBT onboarding (task list, first question of each task, check answers, confirmation), BreatheWell COPD manage and published pages (including eight published sections and preview), and the first company question plus company check-answers and confirmation for the company-details chapter. Later question steps are the same one-question template.

Redirects that must keep working are listed in `scripts/baseline-routes.mjs` (`REDIRECT_PROBES`).
