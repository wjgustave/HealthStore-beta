# Archive index

Files moved here during the design-system rebuild. Nothing in this folder is compiled, linted or served.

These files were archived in `dc8ac22`.

Removed packages, from the lockfile before this phase:

| Package | Version that was installed |
| --- | --- |
| `nhsuk-frontend-v10` | `npm:nhsuk-frontend@^10.6.1` |
| `tailwindcss` | ^4 |
| `@tailwindcss/postcss` | ^4 |

`nhsuk-frontend` 9.6.4 was replaced by 10.7.2. `govuk-frontend` 6.3.0 was replaced by 6.6.0.

| Original path | Reason | What replaced it |
| --- | --- | --- |
| `app/globals.css` | replaced | app/styles/nhsuk.scss, govuk.scss and app.scss, loaded by Next |
| `app/styles/_src/_nhsuk-v10-header-account.scss` | replaced | app/styles/nhsuk.scss, govuk.scss and app.scss, loaded by Next |
| `app/styles/_src/govuk-gaps.scss` | replaced | app/styles/nhsuk.scss, govuk.scss and app.scss, loaded by Next |
| `app/styles/_src/nhsuk-theme.scss` | replaced | app/styles/nhsuk.scss, govuk.scss and app.scss, loaded by Next |
| `app/styles/_src/nhsuk-v10-gaps.scss` | replaced | app/styles/nhsuk.scss, govuk.scss and app.scss, loaded by Next |
| `app/styles/govuk-gaps.generated.css` | replaced | app/styles/nhsuk.scss, govuk.scss and app.scss, loaded by Next |
| `app/styles/nhsuk-theme.generated.css` | replaced | app/styles/nhsuk.scss, govuk.scss and app.scss, loaded by Next |
| `app/styles/nhsuk-v10-gaps.generated.css` | replaced | app/styles/nhsuk.scss, govuk.scss and app.scss, loaded by Next |
| `components/AppShell.tsx` | replaced | components/app/SiteShell.tsx and the nhsuk and govuk wrappers |
| `components/BackToTop.tsx` | removed | nothing (D7) |
| `components/ClearDataModal.tsx` | unused until its confirm page | a confirm page in phase 3 (D4) |
| `components/CookieBanner.tsx` | replaced | components/govuk/CookieBanner.tsx, used by CookieConsentRoot |
| `components/CollapsibleSection.tsx` | unused | nothing; no imports were found |
| `components/DeploymentRegisterTable 2.tsx` | unused Finder duplicate | the file without " 2" in the name |
| `components/HealthIcons.tsx` | unused | nothing; no imports were found |
| `components/LiveSitesStructuredList.tsx` | unused | nothing; no imports were found |
| `components/Nav.tsx` | replaced | components/app/SiteShell.tsx and the nhsuk and govuk wrappers |
| `components/Pagination.tsx` | unused | nothing; no imports were found |
| `components/PdpReadOnlySection.tsx` | unused | nothing; no imports were found |
| `components/PdpSection 2.tsx` | unused Finder duplicate | the file without " 2" in the name |
| `components/PdpSupplierContactCard.tsx` | unused | nothing; no imports were found |
| `components/PdpTabs 2.tsx` | unused Finder duplicate | the file without " 2" in the name |
| `components/PdpWhereLive 2.tsx` | unused Finder duplicate | the file without " 2" in the name |
| `components/PhaseBanner.tsx` | replaced | components/app/SiteShell.tsx and the nhsuk and govuk wrappers |
| `components/compare/CompareDecisionSnapshot.tsx` | unused | nothing; no imports were found |
| `components/home/CaseStudies 2.tsx` | unused Finder duplicate | the file without " 2" in the name |
| `components/home/HeroPathwayVisual.tsx` | unused | nothing; no imports were found |
| `components/home/HomeHeroSearch.tsx` | unused | nothing; no imports were found |
| `components/home/concept/ConceptColumns.tsx` | unused | nothing; no imports were found |
| `components/nhs/NhsFrontendInit.tsx` | replaced | components/app/SiteShell.tsx and the nhsuk and govuk wrappers |
| `components/product/BenefitStack.tsx` | unused | nothing; no imports were found |
| `components/product/ImpactMetric.tsx` | unused | nothing; no imports were found |
| `components/product/PathwayChangeMap.tsx` | unused | nothing; no imports were found |
| `components/product/PdpFundingOpportunities.tsx` | unused | nothing; no imports were found |
| `components/product/ProductHero.tsx` | unused | nothing; no imports were found |
| `components/product/ScenarioControls.tsx` | unused | nothing; no imports were found |
| `components/ui/WidgetShell.tsx` | unused | nothing; no imports were found |
| `docs/COMPARE_CONTENT_MAP 2.md` | unused Finder duplicate | the file without " 2" in the name |
| `docs/COMPARE_RESTRUCTURE_PLAN 2.md` | unused Finder duplicate | the file without " 2" in the name |
| `docs/PDP_CONTENT_MAP 2.md` | unused Finder duplicate | the file without " 2" in the name |
| `docs/PDP_RESTRUCTURE_PLAN 2.md` | unused Finder duplicate | the file without " 2" in the name |
| `docs/PDP_WHERE_ITS_LIVE_REDESIGN 2.md` | unused Finder duplicate | the file without " 2" in the name |
| `docs/TYPOGRAPHY 2.md` | unused Finder duplicate | the file without " 2" in the name |
| `exports/pdp-content-sweep-luscii 2.csv` | unused Finder duplicate | the file without " 2" in the name |
| `exports/pdp-content-sweep-mycopd 2.csv` | unused Finder duplicate | the file without " 2" in the name |
| `exports/pdp-content-sweep-myheart 2.csv` | unused Finder duplicate | the file without " 2" in the name |
| `exports/pdp-iteration-log-luscii 2.csv` | unused Finder duplicate | the file without " 2" in the name |
| `exports/pdp-iteration-log-mycopd 2.csv` | unused Finder duplicate | the file without " 2" in the name |
| `exports/pdp-iteration-log-myheart 2.csv` | unused Finder duplicate | the file without " 2" in the name |
| `lib/deploymentRegister 2.ts` | unused Finder duplicate | the file without " 2" in the name |
| `lib/whereLiveSummary 2.ts` | unused Finder duplicate | the file without " 2" in the name |
| `next.config 2.ts` | unused Finder duplicate | the file without " 2" in the name |
| `nhsuk-frontend.d.ts` | replaced | the types shipped with nhsuk-frontend 10.7.2 |
| `postcss.config.mjs` | replaced | app/styles/nhsuk.scss, govuk.scss and app.scss, loaded by Next |
| `scripts/migrate-deployment-register 2.cjs` | unused Finder duplicate | the file without " 2" in the name |

## Archived while rebuilding screens (phase 3)

| Original path | Reason | What replaced it |
| --- | --- | --- |
| `components/ActionLink.tsx` | unused | components/nhsuk/ActionLink.tsx |
| `components/BackLink.tsx` | replaced | components/nhsuk/BackLink.tsx, now used by every back link |
