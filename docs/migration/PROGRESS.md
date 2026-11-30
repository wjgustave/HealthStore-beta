# Migration ledger

Session protocol for the design-system rebuild. Read the plan, this file and `RECORD.md` at the start of each session. Update this file at the end.

## Current

- Branch: `ds-rebuild` (from `813e42a` on `beta_v1`). Not pushed.
- Phase: all phases 0 to 6 are done. What remains is the human checks listed below, which are not marked as passed.
- App: Next.js development server on http://localhost:3002 (`npm run dev -- -p 3002`, webpack).
- Baseline environment (from `.env.local`, values only): `NEXT_PUBLIC_DISABLE_AUTH` unset so authentication is off, `NEXT_PUBLIC_ALPHA_LINE` unset so the cookie banner is on, `NEXT_PUBLIC_AI_ADVISOR_ENABLED` unset so the advisor is hidden.
- Packages: `nhsuk-frontend` 10.7.2 and `govuk-frontend` 6.6.0. Removed `nhsuk-frontend-v10` (`npm:nhsuk-frontend@^10.6.1`), `tailwindcss` ^4 and `@tailwindcss/postcss` ^4. `lucide-react` and `clsx` stay for the AI advisor. `axe-core` and `html-validate` are development dependencies for the checks.
- Exceptions: E1 to E16 in `EXCEPTIONS.md`. Decisions D1 to D13 unchanged; no new decisions.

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

## Checks

All pass on 17 November 2026. Commands are in `RECORD.md` section 1.

- `npm run test:ds` and `npm test`: 14 files, 123 tests, including the design-system static check (`scripts/ds-check.mjs`, clean over 315 files).
- `npm run check:a11y`: 318 axe checks clean (four show only E7); 126 pages valid HTML. Earlier contrast findings on header links at 320px are explained as E9; the check now waits for the header script.
- `npm run check:keyboard`: 17 checks pass.
- `npm run check:visual`: 84 comparisons identical.
- `npm run check:smoke`: 137 URLs pass at 1280 and 320.
- `npm run build` (webpack, E8), `npx tsc --noEmit`, `npm run lint` (errors at or below baseline: `no-explicit-any` 42, `set-state-in-effect` 8, `no-require-imports` 16 in existing `.cjs` scripts).

## Human checks, not passed

- Screen readers: NVDA with Firefox, JAWS with Chrome, VoiceOver with Safari on macOS and iOS, TalkBack with Chrome.
- Voice control and screen magnification.
- Content review of the strings in `RECORD.md` section 10.
- Design review of the decisions and exceptions E1 to E16, including the home page bands (E10), the comparison count (E11), the hero illustration (E12), the step numbers (E13), the case study images (E14), the disabled compare hint (E15) and the product side navigation (E16).
- Frutiger licence for self-hosting on the deployment domains (D8).
- Usability testing of confirm pages instead of modals (D4), banners instead of toasts (D5), and the compare control.

## Baseline states captured in phase 0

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
- When the compare basket has items, the count is a number in a circle on the Comparison tool link (E11). The link's accessible name says how many are selected.
- The section 13 sweep of the whole repository is phase 5. The harness currently checks the new shell and `app.scss`.

## Phases 2 to 6

- Phase 2: 39 NHS and 2 GOV.UK wrappers, each with a golden test against the package fixture.
- Phase 3: every screen rebuilt. Exceptions E2 (dismiss button) and E3 (font family). Modals became confirm pages (D4); toasts became banners (D5).
- Phase 4: charts, pathway diagram and video embeds in `components/exceptions` (E4, E5, E6).
- Phase 5: whole-repository sweep, archive (`archive/2026-11-ds-rebuild/INDEX.md`), reference sites generated by `npm run reference`, section 13 checks. E7 and E8 found and logged.
- Phase 6: `RECORD.md` sections 1 to 11, before and after captures (`docs/migration/after`, `docs/migration/before-after/index.html`), focus after client navigation.

## Last session

17 November 2026. Finished phases 5 and 6. Fixed a 320px crash when the compare basket had items, sideways scroll on the statuses table, footer link spacing and focus after client navigation. Added the axe, HTML, keyboard and visual checks, generated the reference sites, captured the rebuilt screens and wrote the record. Nothing is pushed.
