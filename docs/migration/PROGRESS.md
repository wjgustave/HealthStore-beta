# Migration ledger

Session protocol for the design-system rebuild. Read the plan, this file and `RECORD.md` at the start of each session. Update this file at the end.

## Current

- Branch: `ds-rebuild` (from `813e42a` on `beta_v1`)
- Phase: 0, in progress. Phase 1 has not started.
- App: Next.js dev server on http://localhost:3002
- Baseline environment (from `.env.local`, values only): `NEXT_PUBLIC_DISABLE_AUTH` unset so authentication is off, `NEXT_PUBLIC_ALPHA_LINE` unset so the cookie banner is on, `NEXT_PUBLIC_AI_ADVISOR_ENABLED` unset so the advisor is hidden.

## Routes

134 concrete URLs are listed by `scripts/baseline-routes.mjs`.

| Group | URLs | Inventory | Baseline capture |
| --- | --- | --- | --- |
| Public and utility | 6 (including not-found) | Written from code; home checked against the screenshot | First load at 4 widths, JavaScript off at 320 and 1280 |
| Catalogue and compare | 3 | Outline, including empty compare | First load, JavaScript off, compare with one product and with four |
| Resources | 28 | Hub and article template; article bodies not listed one by one | First load and JavaScript off |
| Product | 40 | Template written | First load and JavaScript off. The first attempt lost 22 of these to a client navigation; the rerun succeeded |
| Expression of interest | 7 (mycopd) | Template written. Verify's first load lands on details | First load and JavaScript off |
| Supplier portal | 50 | Template written. Check-answers and confirmation redirect when storage is empty | First load and JavaScript off |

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

Not captured, so the phase 0 gate is not closed:

- Per-field form errors and the error summary.
- Signed-in header (authentication is off in this environment).
- Alpha line on, and AI advisor on. Those need the dev server restarted with the flags set.
- Article-by-article and question-by-question inventories. The templates are in `RECORD.md`.

## Last session

16 November 2026. The app is on port 3002. The baseline capture finished: 134 routes, no failed captures, redirects match. A client navigation was cancelling the next product page; the script now uses a fresh page and retries. Home at 320px scrolls sideways. Verify's first load redirects to the details page, heading "Your details".
