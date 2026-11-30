# NHS HealthStore design-system rebuild

Record of the rebuild onto `nhsuk-frontend` 10.7.2 and `govuk-frontend` 6.6.0. Written for designers, accessibility specialists and assessors.

Baseline commit: `813e42a` (16 November 2026), branch `beta_v1`. Rebuild branch: `ds-rebuild`. Exceptions are in [`EXCEPTIONS.md`](EXCEPTIONS.md). The archive index is [`archive/2026-11-ds-rebuild/INDEX.md`](../../archive/2026-11-ds-rebuild/INDEX.md).

## 1. Summary

Every screen of the Commissioning Store and the Supplier portal now uses NHS.UK frontend 10.7.2 components and styles. GOV.UK Frontend 6.6.0 is used only for the cookie banner and the phase banner, restyled to NHS through its settings. Charts, the pathway diagram and video embeds have no component in either system and are recorded exceptions with text equivalents.

| | |
| --- | --- |
| Dates | 16 and 17 November 2026 |
| Packages | `nhsuk-frontend` 10.7.2, `govuk-frontend` 6.6.0. Next.js 16.1.7, React 19.2.3 and TypeScript are unchanged. |
| Removed | `nhsuk-frontend` 9.6.4, `nhsuk-frontend-v10` (10.6.1), `govuk-frontend` 6.3.0, Tailwind CSS 4 and `@tailwindcss/postcss` |
| Added for checks | `axe-core` and `html-validate` (development only) |
| Commit range | `0336498` to the head of `ds-rebuild`, from `813e42a`. Not pushed. |
| Routes | 136 URLs plus 7 redirects, as listed by `scripts/baseline-routes.mjs`. The rebuild kept routes, content, data, API and authentication. Two later route changes are recorded with their screens: Guidance and resources moved to `/guidance-and-resources`, and on 25 November 2026 the Digital therapeutics list became one page per condition or pathway at `/catalogue/{pathway}`. |
| Reference sites | `public/DS`, `public/templates` and `public/sitemap` are generated from the product code by `npm run reference`. |
| Before and after | [`before-after/index.html`](before-after/index.html), from `docs/migration/baseline` and `docs/migration/after` |

Commits:

| Commit | What |
| --- | --- |
| `0336498`, `31e09f5`, `3e5f182`, `aade22e`, `761f1fc` | Phase 0: record, inventories, baseline captures and accessibility trees |
| `dc8ac22`, `e4cfdec` | Phase 1: NHS page shell, stylesheets, archive of the old styles |
| `aa9416f`, `7ba9c27`, `fef44bd`, `04f8495`, `8914be7` | Phase 2 and the first screens: wrappers with golden tests, E1, E2 |
| `0631277`, `32ef7e0`, `0da5ab5`, `be6b23b`, `64c4b86`, `18efc45`, `f77918b`, `ac216a3` | Phase 3: every screen, E3 |
| `28c6ce5` | Phase 4: exceptions E4, E5 and E6 |
| `d469db3`, `41b32c5`, `9e902a0` | Phase 5: sweep, archive, reference sites, section 13 checks, E7 and E8 |
| Last commit on the branch | Phase 6: this record, before and after captures, focus after client navigation |

How to check the result (development server on port 3002 for the browser checks):

| Command | Plan section 13 item |
| --- | --- |
| `npm run test:ds` | 1 golden markup tests, 2 class existence, 3 and 4 forbidden patterns (runs `scripts/ds-check.mjs`) |
| `npm run check:a11y` | 5 axe-core at 320 and 1280 on every route and state, 8 HTML validation |
| `npm run check:keyboard` | 6 keyboard tests |
| `npm run check:visual` | 7 visual comparison with the package fixtures |
| `npm run build`, `npm run lint`, `npm test` | 9 build, lint, unit tests |
| `npm run check:smoke` | One h1, no skipped heading level, no console errors, no sideways scroll, status as at baseline |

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
| D13 | GOV.UK palette black | Accepted by the owner on 16 November 2026. `#0b0c0c` stays where GOV.UK reads palette black, because `$govuk-palette` is not a setting. Logged as E1. |

No new decisions. Sixteen exceptions are logged in `EXCEPTIONS.md`, each with its reason and impact:

| # | Exception | Found |
| --- | --- | --- |
| E1 | GOV.UK palette black in three GOV.UK places (D13) | Phase 1 |
| E2 | Dismiss button on the notification banner (D5) | Phase 3 |
| E3 | Page font family set in `app.scss`, because D8 turns off the NHS font-face rules that also set it | Phase 3 |
| E4 | Impact charts (D11) | Phase 4 |
| E5 | Pathway diagram (D11) | Phase 4 |
| E6 | Video embeds | Phase 4 |
| E7 | NHS radios script sets `aria-expanded` on radios that reveal content; axe reports it | Phase 5 |
| E8 | `npm run build` uses webpack, because Turbopack cannot parse the NHS `scroll-state()` container query | Phase 5 |
| E9 | Header navigation runs past the viewport on narrow screens until the NHS header script runs | After phase 6 |
| E10 | Full-width white bands on the home page, at the owner's request | After phase 6 |
| E11 | Comparison count shown as a number in a circle on the header link | After phase 6 |
| E12 | Hero text is two-thirds and the illustration one-third, lined up with the bottom of the button | After phase 6 |
| E13 | "How it works" numbers shown in NHS blue circles, as on the NHS Notify home page | After phase 6 |
| E14 | The two home case study photographs share one short crop | After phase 6 |
| E15 | The hint of a disabled compare checkbox keeps full contrast | After phase 6 |
| E16 | Product section pages use a copy of the NHS service manual's side navigation in place of the NHS contents list | After phase 6 |

## 3. Change log by screen

Every screen sits in the same shell, which changed for everyone:

| Before | After | What changed for the user |
| --- | --- | --- |
| Custom header and navigation (`AppShell`, `Nav`) with Tailwind | NHS header with service name and navigation; "More" menu on narrow screens | NHS look and behaviour. The compare count is a number in a circle on the Comparison tool link (E11). The link's accessible name still says how many are selected. |
| Skip link to `#main-content` | NHS skip link to `#maincontent` on `main.nhsuk-main-wrapper` | Same purpose, NHS styling |
| Breadcrumb inside `main`, straight after the header | From 26 November 2026, the breadcrumb sits in the NHS template's `beforeContent` block: inside the width container, before `main` (`components/app/Page.tsx`). Every page renders `Page`; the shell supplies only the width container | NHS spacing: 24 pixels from the header and phase banner to the breadcrumb, then the main wrapper's 48 pixels before the h1 (16 and 24 on mobile). Inside `main`, the gap above was 48 to 72 pixels and the h1 touched the breadcrumb. "Skip to main content" now skips the breadcrumb, as on NHS services |
| Custom phase banner | GOV.UK phase banner restyled to NHS | Same text |
| Custom cookie banner | GOV.UK cookie banner restyled to NHS; buttons are GOV.UK buttons in NHS colours | Same choices and storage |
| Custom footer with a Clear data button on portal pages | NHS footer; Clear data is a link to a confirm page (D4) | Clearing data asks first on its own page |
| Floating back-to-top button | Removed (D7) | Use the browser or the skip link |
| Toast pop-ups | NHS notification banner in the page with "Dismiss this message" (D5, E2) | Messages stay until dismissed or the page changes; focus moves to the heading on dismiss |
| Focus stayed on the clicked link after a client navigation | Focus moves to the new page's h1 (`components/app/RouteFocus.tsx`) | Keyboard and screen reader users start at the new content |
| Custom type sizes; Frutiger Light also shipped | Frutiger Regular and Bold, NHS type scale (D8, E3) | NHS typography |

| Screen | Before | After: components used | What changed for the user |
| --- | --- | --- | --- |
| Home `/` | Custom hero, editorial pills, process steps, case-study tiles, KPI tiles | NHS hero with reverse button, action link, numbered list for steps, NHS cards with images for case studies, tags, inset text | Same content in NHS components. Editorial pills are tags. After phase 6, at the owner's request, the page became full-width bands after the NHS Notify home page: the hero spans the page, sections alternate white and the page grey, and each step's image sits beside its text from tablet width (E10). On a full-width screen the hero text is two-thirds and the illustration one-third, lined up with the bottom of the button (E12). The "How it works" numbers are NHS blue circles, as on the NHS Notify home page (E13). The HTG and MTG numbers on the condition cards are plain text, not NHS tags. |
| About, Cookies, Funding, Gate, Page not found | Custom headings, cards, buttons and forms | NHS cards, radios (cookie preferences), password input and error summary (gate), tags, buttons | NHS styles. Funding card headings no longer skip a level. |
| Catalogue `/catalogue` and condition and pathway pages `/catalogue/{pathway}` | Custom filter panel, pills, cards, loading skeleton on one filtered list | NHS clickable cards on the catalogue; NHS cards and tags on each condition or pathway page | On 25 November 2026 the shared Digital therapeutics list (`/catalogue/digital-therapeutics`) became one page per condition or pathway, for example `/catalogue/copd-and-pulmonary-rehab`. Each catalogue card opens its own page, which lists only that pathway's products, with no filter panel. The "See all digital therapeutics" link is removed. The old address and its `?condition=` links show the not-found page, with no redirects. On each product card, the supplier name is secondary text, and the supervision model and conditions are one line of bold small text that reads "{supervision model} for {conditions}", for example "Self-management for COPD and pulmonary rehab". Products that are not available to commission, such as Wellinks, are listed after the others under the heading "Not on the Commissioning Store". The pages render on the server with their data. The flow change is described in [`docs/CATALOGUE_CONDITION_PAGES.md`](../CATALOGUE_CONDITION_PAGES.md). |
| Comparison tool `/compare` | Custom comparison grid | NHS tables in the scroll container, tags, buttons | Same rows, readable as tables |
| Guidance and resources and 28 articles | Custom section cards and article styles | NHS cards, contents, tables, images, do and don't lists, inset text, warning callouts | Three articles had heading skips; heading levels now follow the outline |
| Product pages (overview and 10 sections) | Custom frame with product accent colours, tabs, badges, KPI tiles, charts, videos | NHS grid, side navigation copied from the NHS service manual (E16), cards, details, summary lists, tables, inset text, warning callout, tags (D2), "Add to compare" checkbox with hint; charts, pathway and videos as E4, E5, E6 | Product accent colours are gone. The supervision model and conditions are one line of bold small text, "{supervision model} for {conditions}", above the description. Other badges are NHS tags with the same text. Charts have "View as table". The worth figures are a summary list. From 27 November 2026 the menu of section pages is the NHS service manual's side navigation (E16): the product name as a visible heading, then the section links, with the current page in bold beside a blue bar. From 27 November 2026 a product with section pages has no overview. Its first page is at the product's address, `/apps/{slug}`, and is named after the product: the product name as the h1, the supplier as the caption (a link to the supplier page), the line "{supervision model} for {conditions}", the product summary, then the problem and how the product helps. Its logo, badges, "Get commissioning support" button, "Add to compare" checkbox and snapshot are gone from its pages; the checkbox stays on catalogue cards and the Get commissioning support section page stays. The pages are a hybrid of the NHS mini-hub: the side navigation stays in the one-third column, and every page ends with NHS pagination to the previous and next pages. Section headings use the product's short name: a name in the form "{Name} for {condition}" shortens to {Name}, so "Luscii for COPD" has "The problem Luscii addresses". |
| Supplier pages `/suppliers/{supplier}` | None | NHS breadcrumb, caption, summary list, cards | Added 27 November 2026. One page per supplier with products in the catalogue: the supplier name, contact details where given (contact, email, website) and the supplier's products as catalogue cards. Reached from the supplier caption on a product's first page. |
| Compare control on product pages and cards | Custom toggle with a tooltip when blocked, and a pop-up message on every add and remove | A single small NHS checkbox (`nhsuk-checkboxes--small`), "Add to compare" (`components/CompareCheckbox.tsx`), with the product name as visually hidden label text and an item hint such as "4 of 4 compare slots available". From 25 November 2026, the compare control shows no notification banners. When the product cannot be added, the checkbox is disabled and the hint gives the reason | Ticking the box adds the product; the ticked box, the hint and the header count show the change. Disabling the checkbox is a product decision: NHS guidance advises avoiding disabled controls, so the hint always says why the box cannot be ticked and what to do. The hint keeps full contrast while the label and box are faded (E15). The comparison tool in use for another condition takes priority over a full tool, because removing a product does not help in that case. |
| Expression of interest (7 steps) | Custom fields, buttons and error display | NHS input, textarea, checkboxes with a conditional reveal, radios, summary list, panel, error summary, back link, brand button; "Error: " added to the page title on errors | NHS form patterns and error handling |
| Supplier portal dashboard, product management, published pages, company | Custom cards, status chips, task lists | NHS task list, tags for statuses, cards, summary lists, panels, tables, back link | NHS task-list pattern; statuses keep their words |
| Supplier questions (onboarding, manage, company) | Custom fields, file drop zone, add-another rows | NHS input, textarea, character count, radios and checkboxes with conditional reveals, date input, file upload, select with accessible-autocomplete for country, fieldsets; add-another built from NHS fieldsets and buttons | Same questions in NHS fields. Add another keeps its focus handling: the new item's first field, or the neighbouring item after Remove. |
| Supplier sign-in | Custom form | NHS input and password input with show-password, error summary | Show-password is the NHS control |
| Clear data | `ClearDataModal` and `ui/Modal` dialogs | Confirm page `/supplier-portal/clear-data`, with a warning button and a panel on success (D4). `/manage-data` and `/manage-data/clear-eoi` were removed on 17 November 2026, with the footer link and the API that cleared an organisation's expressions of interest. | No dialog. Clearing portal data asks first on its own page. |
| Portal statuses `/supplier-portal/statuses` | Custom table | NHS table; long status keys wrap | No sideways scroll at 320px |

Screenshots of every route and state, before and after, are in [`before-after/index.html`](before-after/index.html).

## 4. Change log by file

Compared with `813e42a`, leaving out the archive, captures and generated reference sites: 82 files created, 137 changed and 176 removed from their original paths. Every removed file is in `archive/2026-11-ds-rebuild/` at its original path. Every changed file also has its `813e42a` form there. Each has a row in [the archive index](../../archive/2026-11-ds-rebuild/INDEX.md) with the reason and what replaced it.

| Area | Created | Rewritten or changed | Archived |
| --- | --- | --- | --- |
| Styles | `app/styles/nhsuk.scss`, `govuk.scss`, `app.scss` | `app/layout.tsx` loads them in that order | `app/globals.css`, the old `app/styles/*`, PostCSS config, the v9 type shim |
| Shell | `components/app/SiteShell.tsx`, `Page.tsx`, `RouteFocus.tsx`, `useMounted.ts`, `components/nhsuk/DesignSystemInit.tsx` | | `AppShell`, `Nav`, `BackToTop`, `PhaseBanner`, `CookieBanner` |
| Component layer | 39 wrappers in `components/nhsuk`, 2 in `components/govuk`, each with a golden test | | `components/ui/*` except `Button`, `Modal` and `Toast`, which the AI advisor and the banner use |
| Exceptions | `components/exceptions/*` (E4, E5, E6) | | `components/charts/*`, the storytelling chart files, `ProductVideosSection`, `CatalogueSkeleton` |
| Screens | Confirm pages for manage data and clear data | Every page and screen component that drew UI | `ClearDataModal`, old back and action links, unused components found in the sweep |
| Assets | | | Frutiger Light, 29 unused images and logos, Next.js starter images |
| Documents | `docs/migration/*` | | Four documents about the old system, Finder duplicates |
| Reference sites | Generated `public/DS`, `public/templates`, `public/sitemap` | | The hand-written `public/DS` (with its audit reports), `public/templates`, `public/sitemap` and `public/nhs-audit` |
| Tooling | `scripts/ds-check.mjs`, `smoke-routes.mjs`, `a11y-check.mjs`, `keyboard-check.mjs`, `before-after.mjs`, `scripts/reference/*`, `tests/design-system/*` | `package.json` (packages, `build` uses webpack (E8), check scripts), `next.config.ts` (rewrites for the archived audit pages removed), `scripts/capture-baseline.mjs` (`CAPTURE_DIR`, `CAPTURE_WIDTHS`) | |

## 5. Provenance register

Every wrapper renders the 10.7.2 (or GOV.UK 6.6.0) template markup and has a golden test in `tests/design-system/wrappers.test.tsx` or `shell.test.tsx`. Screens also write the same markup directly with the same classes; `scripts/ds-check.mjs` confirms every `nhsuk-*` and `govuk-*` class exists in the compiled package CSS. `public/DS/components/*.html` lists every file that uses each component.

| Element | Source | Component and variant | Main places used | Golden test fixture |
| --- | --- | --- | --- | --- |
| Skip link, header, footer | NHS | Skip link; header with service name and navigation; footer with meta links | Shell | default; "with navigation"; "with meta links" |
| Main actions | NHS | Button, brand variant (D1) | Every form and call to action | default, secondary |
| Secondary and destructive actions | NHS | Button, secondary, reverse (on the hero) and warning | Filters, add another, clear data | default, secondary |
| Links to next steps | NHS | Action link; back link (through Next Link) | Home, product overview; question pages | default |
| Breadcrumb | NHS | Breadcrumb | Every page below the home page | default |
| Cards | NHS | Card: clickable, secondary, with image | Catalogue, funding, resources, home, product sections | clickable, secondary |
| Product section navigation | Exception (E16) | Side navigation copied from the NHS service manual (`app-side-nav`), with `aria-current` on the current link | Product pages | None; no package publishes it |
| Supplier product page preview contents | NHS | Contents list | Portal preview | default |
| Form fields | NHS | Input, textarea, character count, password input, date input, select, file upload, radios, checkboxes, fieldset, hint, error message | EOI, sign-in, gate, supplier questions, cookie preferences, compare checkbox on product cards and product pages | default; input and password input "with error message" |
| Errors | NHS | Error summary | Gate, EOI, sign-in, supplier questions, clear data | default |
| Disclosure | NHS | Details | Catalogue filters, chart tables, pathway text, supplier guidance | default |
| Summaries | NHS | Summary list, with and without actions | Check answers pages, product facts, worth figures, supplier details | default, "with actions" |
| Tables | NHS | Table, in the scroll container where wide | Compare, articles, assurance, statuses, deployment register | default |
| Status labels | NHS | Tag, no colour override (D2) | Catalogue, product badges, portal statuses, pathway changes | default |
| Progress | NHS | Task list | Onboarding, company information, dashboard, assurance passport | default |
| Messages | NHS | Inset text, warning callout, notification banner (E2 adds the dismiss button), panel | Throughout; confirmations | default |
| Hero | NHS | Hero with reverse button | Home | default |
| Images | NHS | Images with caption | Home, articles, product hero | default |
| Guidance lists | NHS | Do and don't list | Guidance articles | default |
| Previous and next pages | NHS | Pagination | Product pages, as in an NHS mini-hub | default |
| Component layer, not used by a screen | NHS | Search input, tabs | Kept for future screens and shown in `public/DS` | default |
| Cookie banner | GOV.UK restyled | Cookie banner, client-side implementation | Every page until a choice is stored | default, "client-side implementation" |
| Phase banner | GOV.UK restyled | Phase banner with an Alpha tag | Every page | default |
| Country search | Third party | `accessible-autocomplete` (GOV.UK) progressively enhancing an NHS select | Company question for country | not a design-system component |
| Impact charts | Exception E4 | `components/exceptions/charts/*` | Local impact and value | `tests/design-system/exceptions.test.tsx` |
| Pathway diagram | Exception E5 | `components/exceptions/PathwayDiagram.tsx` | How it helps, portal pathway editor | `exceptions.test.tsx` |
| Video embeds | Exception E6 | `components/exceptions/ProductVideos.tsx` | Product resources | `exceptions.test.tsx` |
| Figma capture script | Third party | Script tag (D12) | Layout | not UI |

## 6. GOV.UK register

| Component | NHS alternatives considered | Settings applied | Residual differences |
| --- | --- | --- | --- |
| Phase banner | NHS environment banner: it names a deployment environment, such as development or test, not a service phase | `app/styles/govuk.scss`: functional colours set to NHS applied colours, NHS font family with GOV.UK font-face off, NHS type scale (24, 27 and 80 mapped to NHS 22, 26 and 64), NHS spacing points, NHS gutter and focus width | The tag uses GOV.UK palette black where GOV.UK reads it (E1) |
| Cookie banner | None: NHS has no cookie banner | Same settings. The template needs GOV.UK core links and typography and the width-container, grid and button-group objects; these emit only `govuk-` classes | The buttons are GOV.UK buttons and keep GOV.UK green `#0f7a52` with the `#083d29` shadow, from the GOV.UK palette, which is not a setting. The owner chose to keep the GOV.UK cookie banner with its green buttons. The secondary button text is GOV.UK black (E1). `$govuk-spacing-responsive-scale` keeps GOV.UK pixel values. |

## 7. Exclusions register

| Element | Was | Now | Reason | User impact | Decision |
| --- | --- | --- | --- | --- | --- |
| Data dialogs | `ClearDataModal` and `ui/Modal` | Confirm pages, then the action | Neither system has a modal | Each action asks first on its own page; no focus trap | D4 |
| Toasts | Pop-up messages that disappeared | Notification banner in the page with a dismiss button | Neither system has a toast | Messages stay until dismissed or the page changes | D5, E2 |
| Back to top | Floating button | Removed | Not in either system | Use the browser or the skip link | D7 |
| Charts | Product-coloured SVG and canvas charts | HTML bars with NHS colours, figures as text and a table in details | No chart component | Same figures, readable as a table | D11, E4 |
| Pathway diagram | Product-styled flow | Two ordered lists with tags and a text version | No component | Same steps and order | D11, E5 |
| Video embeds | Custom card and thumbnail overlay | Titled iframes and a link to each video | No component | Videos play in place | E6 |
| Catalogue loading skeleton | Animated placeholder | Removed | The page renders on the server with its data, so there is no loading state | No placeholder flash | none |
| Product accent colours | Each product had its own accent | NHS colours only | Not a design-system value | Products look alike; logos and names identify them | none |
| Compare control when blocked | Disabled-looking toggle with a hover tooltip | Disabled small NHS checkbox with the reason as its item hint, at full contrast (E15) | Tooltips are not in either system and hide the reason | The reason is visible and announced | none |
| Back links | Custom back link | NHS back link rendered through Next Link | Wrapper | Client navigation keeps journey state | D10 |
| Footer Clear data | Button that wiped storage at once | Link to the clear-data confirm page | Modals are pages | One more step before clearing | D4 |
| AI advisor | Header button and panel when its flag was on | Not mounted | Out of scope | Not available until rebuilt | D6 |
| GOV.UK palette black | `#0b0c0c` | Still `#0b0c0c` in three GOV.UK places | `$govuk-palette` is not a setting | Black text stays black | D13, E1 |

## 8. Custom values register

Every colour, size, spacing and type value in `app/styles/app.scss` comes from an NHS function, mixin or variable. Outside `components/exceptions`, product code has no inline styles, hex colours or length literals (`scripts/ds-check.mjs`). The values below are the ones that are not NHS tokens. All serve the exceptions.

| Value | Location | Preserves | Why no token fits | Owner | Review date |
| --- | --- | --- | --- | --- | --- |
| `html { font-family: $nhsuk-font-family }` | `app.scss` | NHS typography | NHS sets it only with its CDN font-face rules (E3) | Product team | When NHS separates the two |
| `@font-face` for `/fonts/Frutiger-*.ttf` | `app.scss` | Self-hosted Frutiger (D8) | NHS points at its CDN | Product team | With the licence check |
| `30%` label column, `auto` value column | `.app-chart__row` | Chart label and value layout | No chart grid in NHS | Product team | 17 May 2027 |
| `width: N%` inline style | `components/exceptions/charts/*` | Bar length, from the data | Data-driven | Product team | 17 May 2027 |
| `-45deg` stripes | `$app-chart-stripes` | The "avoided" pattern, so colour is not the only signal | No pattern token | Product team | 17 May 2027 |
| `rotate(90deg)` | `.app-pathway__divider` | Arrow direction on small screens | Layout only | Product team | 17 May 2027 |
| `aspect-ratio: 16 / 9` | `.app-video` | Video frame shape | No media token | Product team | 17 May 2027 |
| `thin` borders | Chart tracks, swatches, tiles, pathway columns | Edges against white | NHS border width tokens are for components | Product team | 17 May 2027 |
| `CanvasText` | Forced-colours block | Edges when backgrounds are removed | System colour | Product team | 17 May 2027 |
| `nhsuk-tint(nhsuk-colour("blue"), 20%)` | `$app-chart-tones` | A lighter chart series | Built from NHS functions; listed because it is a derived colour | Product team | 17 May 2027 |
| `nhsuk-colour("white")` as a section background | `.app-band` | Full-width white bands on the home page (E10) | An NHS token; listed because NHS has no section background, so the rule is product code | Product team | 17 May 2027 |
| `border-radius: 50%` | `.app-nav-count`, `.app-step__number` | The round compare count (E11) and the "How it works" numbers (E13) | NHS has no radius token | Product team | 17 May 2027 |
| `2em`, `0.3em`, `1.5em`, `5.5em`, `85%` | `.app-step__number`, `.app-step__title`, `.app-step__body` | The Notify step circle and the gap beside it (E13) | NHS spacing is a fixed scale, not a size relative to the heading | Product team | 17 May 2027 |
| `aspect-ratio: 3 / 1`, `object-position: center 12%` | `.app-case-study__img` | One short crop shared by the two home case study photographs (E14) | NHS card images have no crop | Product team | 17 May 2027 |
| `opacity: 1 !important` | `.app-disabled-hint` | The reason hint on a disabled compare checkbox at full contrast (E15) | NHS fades a disabled item's hint and has no token to keep it | Product team | 17 May 2027 |
| Line heights `1.25` and `1.3` | `.app-side-nav__heading`, `.app-side-nav__list` | The service manual's side navigation (E16) | The values are the service manual's own; NHS line heights are set per font size | Product team | 17 May 2027 |

## 9. Accessibility register

Automated results on 17 November 2026, development server, Chromium:

| Check | Scope | Result | Where the results are |
| --- | --- | --- | --- |
| axe-core 4.14, WCAG 2.0, 2.1 and 2.2 A and AA | 134 routes at 320 and 1280, plus cookies accepted, compare with one and four products, form errors and signed in: 318 checks | No violations. Four checks show only E7 (`aria-expanded` set on radios by the NHS script) on the two value-proposition question pages | `docs/migration/a11y/axe.json` |
| html-validate, standard preset | Server HTML of 126 pages that return 200 | All valid | `docs/migration/a11y/html.json` |
| Keyboard | 17 checks: skip link; tab order on five pages at 1280 and 320 (order, visible stops, visible focus, no positive tabindex); focus after client navigation on three pages; header More menu with Escape; tabs with arrow keys; details with Enter and Space; error summary focus and links on EOI and sign-in; conditional reveal by arrow keys; file upload opens the chooser; add another and remove | All pass | `docs/migration/a11y/keyboard.json` |
| Visual comparison with package fixtures | 42 fixtures at 320 and 1280 | All 84 identical | `docs/migration/a11y/visual.json` |
| Smoke | 137 URLs at 1280 and 320 | One h1, no skipped levels, no console errors, no sideways scroll, statuses as at baseline | `npm run check:smoke` |

Explained and logged as E9: some full runs reported `color-contrast` findings on white header navigation links at 320px. Until the NHS header script runs, the navigation sits on one line past the viewport, and axe measured the links past the edge against the page background (`#d8dde0`). Delaying the page scripts reproduces it every time, and the NHS header fixture behaves the same before its script runs. The check now waits for the script to mark the header as ready (`data-nhsuk-header-init`) and records axe's failure summary for any finding.

Found and fixed during these checks: a crash at 320px when the compare basket had items (the NHS header script had moved a navigation item that React then replaced), sideways scroll on the statuses table at 320px, footer link spacing, heading skips on funding, the catalogue and three articles, and hydration mismatches on the catalogue, sign-in and three EOI steps.

Per screen:

| Screen group | Automated | Keyboard | Needs a human |
| --- | --- | --- | --- |
| Shell (header, footer, banners) | Clean | Skip link, tab order, More menu, focus after client navigation | Screen reader announcement of the route change and of the cookie banner |
| Home, about, cookies, funding, gate, not found | Clean | Tab order (home); gate error summary covered by axe | Cookie banner flow with screen readers |
| Catalogue and compare | Clean, including compare states | Details, tab order | Compare journey usability (changed interaction) |
| Resources | Clean | Covered by tab order and smoke | Content review of headings changed for the outline |
| Product pages | Clean | Tab order, client navigation | Chart tables and pathway text with screen readers (E4, E5) |
| Expression of interest | Clean, including the error state | Error summary focus | Full journey with screen readers and voice control |
| Supplier portal | Clean except E7 on two question pages | Tab order, conditional reveal, file upload, add another, sign-in errors | `aria-expanded` on radios with screen readers (E7); add-another focus with screen readers |

Needs a human, and is not marked as passed:

- Screen readers: NVDA with Firefox, JAWS with Chrome, VoiceOver with Safari on macOS and iOS, TalkBack with Chrome.
- Voice control and screen magnification.
- Content review of the strings added during the rebuild (section 10).
- Design review of the decisions and exceptions E1 to E16, including the home page bands (E10), the comparison count (E11), the hero illustration (E12), the step numbers (E13), the case study images (E14), the disabled compare hint (E15) and the product side navigation (E16).
- Confirmation that the Frutiger licence covers self-hosting on the deployment domains (D8).
- Usability testing of journeys whose interaction changed: confirm pages instead of modals (D4), banners instead of toasts (D5), and the compare control.

Approach to client navigation (plan section 11): after a client navigation, `components/app/RouteFocus.tsx` moves focus to the page `h1`, or to `main` when the heading has not rendered, with `tabindex="-1"`. Next.js announces the new document title. Header links load a new document, so focus starts at the top as usual.

## 10. Content added

| String | Where | Why |
| --- | --- | --- |
| "Dismiss this message" | Notification banner (`components/ui/Toast.tsx`) | E2 |
| "Clear data?" and "This signs you out and removes every portal edit and onboarding form saved in this browser. This action cannot be undone." | `/supplier-portal/clear-data` | Confirm page (D4) |
| "Clear data – NHS HealthStore" | `/supplier-portal/clear-data` | Confirm page (D4). The manage-data page titles were removed with those pages. |
| "Support links" (visually hidden) | Footer | NHS footer template default heading |
| "Browse More" ("Browse" visually hidden) | Header on narrow screens | NHS header template |
| Compare checkbox hints when the product cannot be added: "All slots are in use, remove a DTx to add another" and "Comparison tool is being used by another condition. Clear Comparison tool to add to compare" | Product cards and product pages | Added 25 November 2026; they replace "A maximum of 4 apps can be in the comparison tool." and the longer condition message |
| Compare checkbox item hint "{n} of 4 compare slots available" | Product cards and product pages | Added 25 November 2026 with the checkbox |
| Supplier page headings "Supplier details", "Product on the NHS HealthStore" and "Products on the NHS HealthStore ({n})", the caption "Supplier" and the row keys "Contact", "Email" and "Website" | `/suppliers/{supplier}` | Added 27 November 2026 with the supplier pages |

Existing strings that moved into NHS components keep their wording, for example "View as table", "Text-only pathway description", "Add to compare" and "Error: " in page titles.

The catalogue filter strings "Apply filters", "Clear filters" and "Remove filter: {filter name}" were removed on 25 November 2026 with the filtered list. Each condition or pathway now has its own page.

## 11. Open items

- Back links on the expression of interest steps and supplier question and check-answers pages are still inside `main`. The NHS template puts them in `beforeContent`, like the breadcrumb; moving them into `Page`'s `beforeContent` gives them the same spacing.
- Review the dismissible notification banner when either design system ships a dismiss control (D5, E2).
- E7: suggest to the NHS design system (and GOV.UK Frontend, which does the same) that `aria-expanded` is set on checkboxes only, or on an element radios allow.
- E8: return `npm run build` to Turbopack when it parses `scroll-state()`; `npm run dev:turbo` stops on the same rule.
- The AI advisor has no styles once Tailwind and `globals.css` are removed, and cannot be switched on until it is rebuilt (D6).
- `jose` and `zod` are installed and imported nowhere. They belong to authentication and API work, which is out of scope, so they stay.
- The DTAC status "required but not confirmed" uses a green NHS tag, as at baseline. A content or design review may choose a different tag colour (D2 keeps tags as they are).
- Add another rows are edited in place on the published-page editors. The NHS pattern for longer lists is a separate page per item; review with users.
- The signed-in organisation line is not in the NHS header, which has no slot for it.
- Suggested NHS design system backlog items: a dismissible notification banner, a chart or data-visualisation pattern with a table equivalent, a pathway comparison pattern, and a cookie banner.
- E9: check the header on a production deployment at 320px with a throttled connection, and suggest to the NHS design system that the navigation wraps until its script has run.
- The home page captures in `docs/migration/after` predate the bands (E10). Re-run the after capture before the next review.
- E10: remove the `app-band` rule if the NHS design system adds a section or band pattern. The Notify page also ends with a blue call-to-action band; the home page has no content for one yet, and content is out of scope.
- E11: remove the comparison circle if the NHS header gains a count or notification.
- E12: the hero illustration alignment is product layout. Remove the `app-hero` rules if the NHS hero gains a way to align an image with a line of text.
- E13: remove the step circles if the NHS numbered list gains a circle.
- E14: remove the home case study crop if the photographs are replaced with images that already match.
- E15: remove the full-contrast hint rule if the NHS checkboxes stop fading the hint of a disabled item, or if the compare checkbox stops being disabled.
- E16: replace the copied side navigation if the NHS design system publishes one, and suggest it to the NHS design system backlog (the service manual and NHS Notify each keep their own copy).
- Before and after captures are on the development server. The AI advisor open state has no after capture, because the advisor is not mounted (D6).

## Screen inventories

These inventories were written in phase 0 and describe the product at `813e42a`, before the rebuild. Section 3 says what changed.

Shared chrome, from `components/AppShell.tsx` and `components/Nav.tsx`, on every page except the gate:

- Skip link, "Skip to main content", target `#main-content`.
- Header with the NHS logo, service name HealthStore, and navigation: About, Product catalogue, Comparison tool (the count is shown when the basket is not empty), Funding index, Guidance and resources. AI Advisor is added only when auth is on and the advisor flag is on. In the supplier portal the links are Dashboard, Product management, Published pages.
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

- Purpose: choose a condition or pathway. Pattern: hub.
- Title: "Product catalogue — NHS HealthStore". Heading: "Product catalogue".
- Regions: breadcrumb, then a "Digital therapeutics" section with the line "Find digital therapeutics by condition and pathway." and a group of NHS clickable cards, one for each condition or pathway that has a product available to commission. Today these are COPD and pulmonary rehab, and Cardiac rehabilitation. Then "Pathways and conditions coming to the NHS HealthStore soon", with a "Coming soon" bulleted list of the pathways with no products yet.
- Interactive: each card opens its condition or pathway page at `/catalogue/{pathway}`. Query strings on `/catalogue` are ignored.
- States: the coming-soon section is omitted when every pathway has a product. Cookie and compare states change the chrome only. No form error.
- Pathways, their addresses and the condition tags they cover are listed in `lib/cataloguePathways.ts`. COPD and pulmonary rehab share one card and one page.

### Condition and pathway pages `/catalogue/{pathway}`

- Purpose: choose a product for one condition or pathway. Pattern: catalogue. Added on 25 November 2026 in place of the filtered Digital therapeutics list. See [`docs/CATALOGUE_CONDITION_PAGES.md`](../CATALOGUE_CONDITION_PAGES.md).
- Pages: `/catalogue/copd-and-pulmonary-rehab` and `/catalogue/cardiac-rehabilitation`. A pathway gets its page once it has a product available to commission. Any other address under `/catalogue/`, such as `/catalogue/insomnia`, is the not-found page.
- Title: "{pathway} — NHS HealthStore". Heading: the pathway name, followed by a one-sentence lede.
- Regions: breadcrumb (Product catalogue, pathway), then in a two-thirds column a list of product cards in alphabetical order. Each card has a decorative logo (empty alt), the product name as an h2 linking to the product page, the supplier, the line "{supervision model} for {conditions}", a summary, maturity tag where shown, "View product details", and the small "Add to compare" checkbox with an item hint that shows the free compare slots, or why the product cannot be added. An NHSE £125k tag appears on eligible products other than CliniTouch.
- "Not on the Commissioning Store": an h2 section after the list for products that are not available to commission, with h3 card headings and the grey tag "Not available to commission". Wellinks is listed here on the COPD page. The section is omitted when the pathway has no such product.
- States: compare empty, one and full. No form.
- The old list at `/catalogue/digital-therapeutics`, and its `?condition=` addresses, are not redirected. They return the not-found page.

### Supplier pages `/suppliers/{supplier}`

- Purpose: see who supplies a product and what else they have on the NHS HealthStore. Pattern: content page. Added on 27 November 2026. Captured on my mhealth (`/suppliers/my-mhealth-limited`), which has myCOPD and myHeart.
- Pages: one for each supplier with a product in the catalogue. The address is the supplier name without any bracketed note, in lowercase words joined by hyphens, for example `/suppliers/luscii-healthtech-bv`. Built from the product records (`lib/suppliers.ts`). Any other address under `/suppliers/` is the not-found page. A product whose supplier has no page, because none of its products is in the catalogue, shows the supplier caption as plain text.
- Title: "{supplier} — NHS HealthStore". Heading: the supplier name, with the caption "Supplier" under it.
- Regions: breadcrumb (Product catalogue), then in a two-thirds column "Supplier details", a summary list of contact, email and website where the products give them (omitted when there are none), then "Products on the NHS HealthStore ({n})" with the catalogue's product cards and h3 card headings.
- Interactive: email and website links, the product cards and their "Add to compare" checkboxes.

### Comparison tool `/compare`

- Purpose: compare up to four products from the same condition. Pattern: tool.
- Title: "Comparison tool — NHS HealthStore". Heading: "Comparison tool".
- Regions: breadcrumb, explanation, "Compared condition: None" or the shared condition name, then either an empty message with "Go to product catalogue" or the comparison tables.
- Interactive: "Clear all" when at least one product is selected. Each selected product can be removed from the tables. `?ids=` writes those ids into the basket.
- States: empty (no Clear all, empty message), one product, four COPD products (mycopd, luscii-copd, copdhub, wellinks). A skeleton with no text is the Suspense fallback and is not the normal first paint.
- Hidden text: none on the empty state beyond the shared chrome.

### Guidance and resources and articles

- Hub `/guidance-and-resources`. Title "Guidance and resources — NHS HealthStore". Heading "Guidance and resources". Six cards. Five go to section hubs. "Long-term management of a DTx" points at `#` and does not open a page.
- Section hubs list their articles as cards. Headings match the metadata titles already listed in the route grep of `app/guidance-and-resources`.
- Articles use `GuidanceArticle`: breadcrumb (Guidance and resources, section, article), one h1, body in a two-thirds column. Some articles include a table with a caption, or a do and don't list. No forms. Cookie and compare states affect the chrome only.
- The old hub path `/resources` and its article paths are not redirected. They return the not-found page.

### Supplier portal dashboard `/supplier-portal`

- Purpose: entrance to the portal. Pattern: hub. The sample supplier is Aurora Health Limited. There is no sign-in wall while the prototype keeps answers in the browser.
- Title: "Dashboard — HealthStore Supplier portal". Heading: "Dashboard", with caption "Aurora Health Limited".
- Regions: lede, an attention list in the two-thirds column, then cards for Company information, Product management, Published pages, Contact and Account management. The "Portal sections" heading is visually hidden.
- Interactive: the five cards, plus the footer "Clear data" button that wipes portal storage and goes to sign-in.
- States: attention list content depends on browser storage. First load, with empty storage, is the captured state. Signed-in versus signed-out does not apply while auth is off.

### Product pages

Captured for myCOPD, Luscii for COPD, myHeart, and Sleepio (the sparse product). Every other file in `content/apps` uses the same templates. A product with no curated narrative has an overview only; section URLs 404. A product with a curated narrative (myCOPD, Luscii for COPD, Joint Academy, myHeart and Wellinks) has no overview: `/apps/{slug}` is its first page, named after the product, and `/apps/{slug}/how-it-helps` is the not-found page.

First page `/apps/{slug}` (products with section pages):

- Purpose: understand what the product is and the problem it addresses. Pattern: hybrid mini-hub.
- Title: "{product name} — NHS HealthStore". Heading: the product name, with the supplier as a caption under it, linked to the supplier page.
- Regions, in order: breadcrumb (Product catalogue, the product's condition or pathway page), side navigation, market-preview warning when the product is not available to commission, heading and supplier caption, the line "{supervision model} for {conditions}", the product summary (the catalogue card text in full), the problem, how the product helps (omitted for a market preview), then pagination with a link to the next page.
- Section headings use the short name ("The problem Luscii addresses"); the h1, caption, title, side navigation and breadcrumb use the full name.

Overview `/apps/{slug}` (products without section pages):

- Purpose: decide whether to read on or ask for commissioning support. Pattern: product hub.
- Title: "{product name} — NHS HealthStore". Heading: the product name, with the supplier as a caption under it.
- Regions, in order: breadcrumb (Product catalogue, the product's condition or pathway page, product; a product whose condition has no page yet, such as Sleepio, has Product catalogue, product), then in the two-thirds column a market-preview warning when the product is not available to commission, logo, the line "{supervision model} for {conditions}", lede, "Get commissioning support" (omitted for a market preview), a small "Add to compare" checkbox with a hint showing the free compare slots, alerts when present, commissioning snapshot (omitted for a market preview), overview paragraphs, express-interest callout.
- Interactive: the commissioning-support link to `/apps/{slug}/express-interest`, the "Add to compare" checkbox (ticked while the product is in the comparison tool; disabled, with the reason as its hint, when the tool is full or in use for a different condition; no notification banners).
- States: compare empty, one, and full (four). Market preview (Wellinks is the example in content, not in this capture set). Missing slug is the not-found page. Cookie banner on first load.
- Hidden text: logo alt is "{product name} logo". The market-preview warning prefixes "Important:" in visually hidden text, and uses `role="text"` on the warning label. That role is invalid and is listed for removal in the plan.

Section pages `/apps/{slug}/{section}`:

- Side navigation (E16) in the one-third column, headed with the product name; the first link is the product name (the first page). The current page is in bold beside a blue bar and has `aria-current="page"`. Breadcrumb: Product catalogue, the condition or pathway page, the product (its first page). Title: "{section} — {product} — NHS HealthStore". Heading is the section name, caption is the product.
- Every page ends with NHS pagination: "Previous page" and "Next page" links named after the neighbouring pages, in side navigation order. The first page has only Next and the last only Previous.
- Local impact and value: local impact figures and narrative. Shown in full for the demo commissioner context.
- Funding levers: linked funds. Omitted content when the product has none.
- Assurance, procurement, get commissioning support, and resources: one section, and that section's heading is the page h1.
- Implementation: implementation plus interoperability.
- Peer and patient experience: NHS experience when the product has sites, then publications unless it is a market preview.
- Old URLs redirect: the-problem (to the first page), local-impact, local-value-worth, nhs-experience, how-to-buy. Confirmed on 16 November 2026 for myCOPD; the-problem confirmed on 27 November 2026.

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
- `/guidance-and-resources/after-appointment/clinical-responsibility`. Title: Clinical responsibility — NHS HealthStore. No h2. Prose only.
- `/guidance-and-resources/after-appointment/continued-access-to-alternative-care`. Title: Continued access to alternative care — NHS HealthStore. No h2. Prose only.
- `/guidance-and-resources/after-appointment`. Title: After a patient appointment — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/during-appointment/clinical-software-integration`. Title: Integration with clinical software — NHS HealthStore. Sections: Prescribing via DM+D; Communications via the NHS App and onboarding journey. Prose only.
- `/guidance-and-resources/during-appointment/how-dtx-improve-outcomes`. Title: How digital therapeutics (DTx) improve patient outcomes — NHS HealthStore. Sections: Supporting behaviour changes over time; Building confidence to self-manage; Extending the reach of a clinical programme; Reducing pressure on services. Prose only.
- `/guidance-and-resources/during-appointment/overcoming-barriers`. Title: Overcoming barriers to using digital therapeutics (DTx) — NHS HealthStore. Sections: Assessing a patient's digital capabilities; Using in-person help to support adoption; Working with local partners and third-sector organisations. Contains: list.
- `/guidance-and-resources/during-appointment`. Title: During the appointment — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/during-appointment/what-is-expected-of-patients`. Title: Make it clear what is expected of patients and keep it simple — NHS HealthStore. No h2. Prose only.
- `/guidance-and-resources/during-appointment/why-nhs-england-advocates-dtx`. Title: Why NHS England is an advocate of digital therapeutics (DTx) — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/guidance/dtx-evidence`. Title: Evidence of digital therapeutics (DTx) success — NHS HealthStore. No h2. Contains: table.
- `/guidance-and-resources/guidance/local-partners-digital-inclusion`. Title: Utilising local partners and third-sector organisations to help deliver digital inclusion work — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/guidance/nhs-10-year-health-plan`. Title: Alignment with The NHS 10-Year Health Plan — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/guidance`. Title: Training and guidance — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/guidance/targeted-human-support`. Title: Using targeted human support to enable digital inclusion — NHS HealthStore. No h2. Contains: do and don't list.
- `/guidance-and-resources/guidance/understanding-digital-capabilities`. Title: Find ways of understanding patients' digital capabilities — NHS HealthStore. No h2. Contains: do and don't list.
- `/guidance-and-resources/preparing-to-recommend/case-studies-and-best-practice`. Title: Case studies and best practice — NHS HealthStore. No h2. Prose only.
- `/guidance-and-resources/preparing-to-recommend/clinician-onboarding-guidance`. Title: Clinician onboarding guidance — NHS HealthStore. No h2. Prose only.
- `/guidance-and-resources/preparing-to-recommend/embedding-dtx-into-a-pathway`. Title: Embedding digital therapeutics (DTx) into a service or pathway — NHS HealthStore. No h2. Contains: do and don't list.
- `/guidance-and-resources/preparing-to-recommend/identifying-suitable-patients`. Title: Identifying suitable patients for digital therapeutics (DTx) inclusion — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/preparing-to-recommend/introducing-dtx-to-patients`. Title: How to introduce digital therapeutics (DTx) to your patients — NHS HealthStore. Sections: Language to use; Digital therapeutics as an integral part of treatment. Contains: table, list.
- `/guidance-and-resources/preparing-to-recommend`. Title: Preparing to recommend a DTx — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/preparing-to-recommend/using-nhs-healthstore`. Title: Using NHS HealthStore — NHS HealthStore. Sections: Start using NHS HealthStore; A simplified NHS HealthStore workflow; Clinical and information governance. Contains: image, list.
- `/guidance-and-resources/preparing-to-recommend/what-the-nhs-healthstore-is`. Title: What The NHS HealthStore is — NHS HealthStore. Sections: For commissioners; For clinicians; For patients; For suppliers. Contains: list.
- `/guidance-and-resources/prior-to-appointment/ardens-templates`. Title: Ensuring Ardens templates are updated to include digital therapeutics (DTx) — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/prior-to-appointment`. Title: Prior to patient appointment — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/prior-to-appointment/patient-challenges`. Title: Recognition of the challenges patients might have — NHS HealthStore. No h2. Contains: list.
- `/guidance-and-resources/prior-to-appointment/self-management-and-remote-care`. Title: What we mean by Self-management, Remote Management and Remote Monitoring — NHS HealthStore. Sections: Self-management; Remote Management; Remote Monitoring (the virtual ward — a grouping of virtually monitored patients). Contains: list.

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
