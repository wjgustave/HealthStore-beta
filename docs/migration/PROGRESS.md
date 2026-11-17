# Migration ledger

Session protocol for the design-system rebuild. Read the plan, this file and `RECORD.md` at the start of each session. Update this file at the end.

## Current

- Branch: `ds-rebuild` (from `813e42a` on `beta_v1`)
- Phase: 1 gate passed with exception E1. Phase 2 wrappers cover the components used so far. Phase 3 has rebuilt cookies, page not found, the gate, about, resources, funding, and the shared frames for the catalogue, home, product pages, compare, expression of interest and the supplier portal. Those frames no longer add a second width container. Filters, product section bodies, compare tables, EOI fields and portal forms still use the previous controls. Phases 4 to 6 are not started.
- App: Next.js dev server on http://localhost:3002
- Baseline environment (from `.env.local`, values only): `NEXT_PUBLIC_DISABLE_AUTH` unset so authentication is off, `NEXT_PUBLIC_ALPHA_LINE` unset so the cookie banner is on, `NEXT_PUBLIC_AI_ADVISOR_ENABLED` unset so the advisor is hidden.
- Packages: `nhsuk-frontend` 10.7.2 and `govuk-frontend` 6.6.0. Removed `nhsuk-frontend-v10` (`npm:nhsuk-frontend@^10.6.1`), `tailwindcss` ^4 and `@tailwindcss/postcss` ^4. `lucide-react` and `clsx` stay for the AI advisor.

## Routes

134 concrete URLs are listed by `scripts/baseline-routes.mjs`.

| Group | URLs | Inventory | Baseline capture |
| --- | --- | --- | --- |
| Public and utility | 6 (including not-found) | Written from code; home checked against the screenshot | First load at 4 widths, JavaScript off at 320 and 1280 |
| Catalogue and compare | 3 | Outline, including empty compare | First load, JavaScript off, compare with one product and with four |
| Resources | 28 | Each article listed: title, sections, and whether it has a table, list, image, or do and don't list | First load and JavaScript off |
| Product | 40 | Template written | First load and JavaScript off. The first attempt lost 22 of these to a client navigation; the rerun succeeded |
| Expression of interest | 7 (mycopd) | Template written. Verify's first load lands on details | First load and JavaScript off |
| Supplier portal | 50 | Template written, and every onboarding and company question is listed with its type | First load and JavaScript off. Question pages redirect to sign-in until the portal storage says signed in |

Other product slugs and later question steps use the same templates. They are named in `RECORD.md` and are not each given a separate capture.

## Failing checks

`npm run test:ds` passes. The colour check passes with exception E1: `#0b0c0c` remains only on the accordion hover, the secondary GOV.UK button and the grey tag. `npm run baseline` is unchanged.

## States still to capture

Captured on 16 November 2026, all successful in `docs/migration/baseline/index.json`:

- First load at 320, 641, 769 and 1280, and JavaScript off at 320 and 1280, for all 134 URLs.
- Cookie banner accepted and rejected on `/` and `/cookies`.
- Compare basket with one product and with four COPD products, on home, both catalogue pages, compare, and the four product overviews.
- All seven redirects in `next.config.ts`.

Also captured on 16 November 2026:

- Form errors at 1280px: gate with a wrong password, empty expression-of-interest details, empty supplier sign-in, and the product-name question left blank. Each shows an error summary and a field message.
- Alpha line on, home only. The cookie banner is absent. The footer Cookies link remains.
- Signed-in header on home and myCOPD, with authentication enabled and a sealed session. There is no sign-in page in the app, so this state cannot be reached through the UI. The header shows AI Advisor and the footer shows Manage data.
- AI advisor panel open on home. It is a dialog.

Not captured, and recorded as the same pattern rather than a separate screenshot:

- The error state of every other question. The blank product-name page is the example. Each question's required message is in `lib/supplierOnboardingErrors.ts`.
- A signed-out header with authentication enabled. With authentication on and no session, `isLoggedIn` is false, so the header matches the open-access capture already stored.

## Phase 1

Done:

- Old styles, PostCSS config, the v9 type shim, the previous shell, confirmed-unreferenced components and the Finder duplicates are in `archive/2026-11-ds-rebuild/` (`dc8ac22`). The archive is excluded from TypeScript, ESLint and Vitest.
- `app/styles/nhsuk.scss`, `govuk.scss` and `app.scss` are loaded from the layout, in that order. Frutiger Regular (400) and Bold (600 and 700) are declared in `app.scss` under the family name `Frutiger W01`.
- The shell follows the 10.7.2 page template: skip link, header, phase banner, width container, `<main class="nhsuk-main-wrapper" id="maincontent">`, footer. The Figma capture script is still in the layout. The AI advisor is not mounted.
- `npm run test:ds` runs the golden markup tests and the stylesheet checks.

Gate, passed with exception E1 on 16 November 2026:

- The home page renders the official header and footer.
- Golden tests exist and run (`npm run test:ds`).
- Compiled GOV.UK CSS has no `#1d70b8`, no `#ffdd00` and no `GDS Transport`. `#0b0c0c` remains only where E1 allows it. The owner accepted that exception.

## Notes from phase 1

D1 to D12 stay as agreed. These are notes, not new decisions:

- NHS has no surface colour. GOV.UK surface background uses the NHS template background, surface text uses the NHS text colour, and surface border uses the NHS border colour.
- GOV.UK asks for type points 24, 27 and 80. Those names are not on the NHS scale. They use the NHS 22, 26 and 64 sizes so the stylesheet compiles.
- `$govuk-spacing-points` is the NHS scale. `$govuk-spacing-responsive-scale` is a separate `!default` map and still has the GOV.UK pixel values.
- Manage data and Clear data are not in the new footer. Their confirm pages are phase 3 (D4).
- The signed-in organisation line is not in the header. The header has no slot for it yet.
- When the compare basket has items, the count is part of the navigation link text.
- The section 13 sweep of the whole repository is phase 5. The harness currently checks the new shell and `app.scss`.

## Last session

17 November 2026. Funding, the catalogue hub, and the shared frames for home, product pages, compare, expression of interest and the supplier portal now sit in the shell without a second width container. Their inner controls are not all rebuilt. Phases 4 to 6 have not started.
