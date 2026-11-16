# Migration ledger

Session protocol for the design-system rebuild. Read the plan, this file and `RECORD.md` at the start of each session. Update this file at the end.

## Current

- Branch: `ds-rebuild` (from `813e42a` on `beta_v1`)
- Phase: 0 complete enough to start Phase 1. Phase 1 has not started.
- App: Next.js dev server on http://localhost:3002
- Baseline environment (from `.env.local`, values only): `NEXT_PUBLIC_DISABLE_AUTH` unset so authentication is off, `NEXT_PUBLIC_ALPHA_LINE` unset so the cookie banner is on, `NEXT_PUBLIC_AI_ADVISOR_ENABLED` unset so the advisor is hidden.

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

No rebuilt-product checks yet. Phase 0 capture script is `npm run baseline`.

## Open decisions

None yet. D1 to D12 stay as agreed.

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

## Last session

16 November 2026. Phase 0 inventories now list every resource article and every supplier question. The remaining states above were captured. The dev server on port 3002 was put back to the original environment afterwards: authentication off, alpha line off, AI advisor off.
