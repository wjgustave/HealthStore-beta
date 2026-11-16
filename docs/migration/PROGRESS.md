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
| Public and utility | 6 (including not-found) | Written from code for home, about, cookies, funding, gate, not-found | Not yet confirmed against screenshots |
| Catalogue and compare | 3 | Outline only | Not started |
| Resources | 28 | Outline only | Not started |
| Product | 40 (mycopd, luscii, myheart, sleepio × overview and 9 sections) | Template outline only | Not started |
| Expression of interest | 7 (mycopd) | Template outline only | Not started |
| Supplier portal | 50 | Template outline only | Not started |

Other product slugs and later question steps use the same templates. They are named in `RECORD.md` and are not each given a separate capture.

## Failing checks

No rebuilt-product checks yet. Phase 0 capture script is `npm run baseline`.

## Open decisions

None yet. D1 to D12 stay as agreed.

## States still to capture

- First load at 320, 641, 769 and 1280, and JavaScript off at 320 and 1280, for every listed URL.
- Cookie banner accepted and rejected on `/` and `/cookies`.
- Compare basket with one product and with four COPD products, on home, catalogue, compare and the four product overviews.
- Redirects in `next.config.ts`.
- Not in this pass: per-field form errors, signed-in chrome (auth is off in this environment), alpha-line and AI-advisor-on (those need a separate server environment). Loading skeletons exist on compare and will appear only for the Suspense fallback, which a full navigation may skip.

## Last session

16 November 2026. Created the branch, the record, the route list and the Playwright capture script. Started the app on port 3002. Inventories for the six public and utility screens are drafted from the current code. A home-page smoke capture succeeded (cookie banner visible, h1 "Enabling the self-management of long-term health conditions", sideways scroll at 320px). The full capture of 134 routes is running.
