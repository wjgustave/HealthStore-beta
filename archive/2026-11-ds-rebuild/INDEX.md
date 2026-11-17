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

## Archived when the exceptions were rebuilt (phase 4)

| Original path | Reason | What replaced it |
| --- | --- | --- |
| `app/apps/CatalogueSkeleton.tsx` | unused | nothing; the catalogue page reads its filter on the server and has no loading state |
| `components/ProductVideosSection.tsx` | replaced | components/exceptions/ProductVideos.tsx (E6) |
| `components/charts/BeforeAfterImpact.tsx` | replaced | components/exceptions/charts/BeforeAfterImpact.tsx (E4) |
| `components/charts/HorizontalBarChart.tsx` | replaced | components/exceptions/charts/HorizontalBarChart.tsx (E4) |
| `components/charts/BenchmarkRange.tsx` | unused | nothing; no imports were found |
| `components/charts/CoverageFunnel.tsx` | unused | nothing; no imports were found |
| `components/charts/CoverageSankey.tsx` | unused | nothing; no imports were found |
| `components/charts/InsightCallout.tsx` | unused | nothing; no imports were found. Product pages use the NHS inset text |
| `components/charts/MiniBarTrack.tsx` | unused | nothing; no imports were found |
| `components/charts/RetentionCurve.tsx` | unused | nothing; no imports were found |
| `components/charts/index.ts` | unused | nothing |
| `components/charts/__tests__/charts.test.tsx` | replaced | tests/design-system/exceptions.test.tsx |
| `components/product/LusciiImpactCharts.tsx` | replaced | components/exceptions/product/LusciiImpactCharts.tsx (E4) |
| `components/product/MycopdImpactCharts.tsx` | replaced | components/exceptions/product/MycopdImpactCharts.tsx (E4) |
| `components/product/PathwayDiagram.tsx` | replaced | components/exceptions/PathwayDiagram.tsx (E5) |
| `components/product/PdpWorthTiles.tsx` | rewritten | components/product/PdpWorthTiles.tsx, now an NHS summary list |
| `components/storytelling/ChartPanel.tsx` | unused | nothing; only exported from the storytelling index |
| `components/storytelling/ImpactBar.tsx` | unused | nothing; only exported from the storytelling index |
| `components/storytelling/KpiTile.tsx` | unused | nothing; only exported from the storytelling index |
| `components/storytelling/PathwayVisual.tsx` | unused | nothing; only exported from the storytelling index |

## Archived in the whole-repository sweep (phase 5)

| Original path | Reason | What replaced it |
| --- | --- | --- |
| `components/Collapsible.tsx` | unused | nothing; no imports were found after the screens were rebuilt |
| `components/ExpressInterestWhiteButton.tsx` | unused | nothing; no imports were found after the screens were rebuilt |
| `components/ProductPageExpander.tsx` | unused | nothing; no imports were found after the screens were rebuilt |
| `components/home/EditorialImage.tsx` | unused | nothing; no imports were found after the screens were rebuilt |
| `components/home/EditorialPills.tsx` | unused | nothing; no imports were found after the screens were rebuilt |
| `components/home/formatDate.ts` | unused | nothing; no imports were found after the screens were rebuilt |
| `components/product/EvidenceLabel.tsx` | unused | nothing; no imports were found after the screens were rebuilt |
| `components/ui/ClickableChevronCard.tsx` | unused | nothing; no imports were found after the screens were rebuilt |
| `components/ui/FormField.tsx` | unused | nothing; no imports were found after the screens were rebuilt |
| `lib/homeLayoutStorage.ts` | unused | nothing; no imports were found after the screens were rebuilt |
| `lib/liveSiteContact.ts` | unused | nothing; no imports were found after the screens were rebuilt |
| `lib/storeAccent.ts` | unused | nothing; components no longer take an accent colour |
| `public/fonts/Frutiger-Light.ttf` | unused | nothing; D8 keeps Regular and Bold only |
| `public/images/home-hero-illustration-v2.png` | unused | nothing; not referenced by code, content or config |
| `public/images/home-hero-illustration-v3.png` | unused | nothing; not referenced by code, content or config |
| `public/images/home-hero-illustration.png` | unused | nothing; not referenced by code, content or config |
| `public/images/home-hero.jpg` | unused | nothing; not referenced by code, content or config |
| `public/images/home/concept-dtx-ready.svg` | unused | nothing; not referenced by code, content or config |
| `public/images/home/concept-featured-therapeutic.svg` | unused | nothing; not referenced by code, content or config |
| `public/images/home/concept-patient-story.svg` | unused | nothing; not referenced by code, content or config |
| `public/images/home/concept-west-yorkshire.svg` | unused | nothing; not referenced by code, content or config |
| `public/images/home/promo-icb-dtx-ready.png` | unused | nothing; not referenced by code, content or config |
| `public/logos/clinitouch.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/copdhub.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/d-reach-hf.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/digital-heart-manual.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/gro-health-heartbuddy.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/kiactiv.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/luscii.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/mycopd.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/myheart.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/next.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/nhs-app.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/nhs-blue-alt.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/nhs-login.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/nhs-logo-blue-alt.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/nhs-logo.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/nhs-notify.svg` | unused | nothing; not referenced by code, content or config |
| `public/logos/nhsapp.png` | unused | nothing; not referenced by code, content or config |
| `public/logos/nhslogin.png` | unused | nothing; not referenced by code, content or config |
| `public/logos/nhsnotify.png` | unused | nothing; not referenced by code, content or config |
| `public/logos/pumping-marvellous.svg` | unused | nothing; not referenced by code, content or config |
| `docs/NHS_DESIGN_SYSTEM_MIGRATION.md` | removed | docs/migration/RECORD.md, which describes the rebuilt system |
| `docs/NHS_DS_ACCESSIBILITY_AUDIT.md` | removed | docs/migration/RECORD.md, which describes the rebuilt system |
| `docs/TYPOGRAPHY.md` | removed | docs/migration/RECORD.md, which describes the rebuilt system |
| `docs/component-decision-log.md` | removed | the exclusions register in docs/migration/RECORD.md and docs/migration/EXCEPTIONS.md |
| `public/file.svg` | unused | nothing; Next.js starter image, not referenced |
| `public/globe.svg` | unused | nothing; Next.js starter image, not referenced |
| `public/vercel.svg` | unused | nothing; Next.js starter image, not referenced |
| `public/window.svg` | unused | nothing; Next.js starter image, not referenced |
| `public/DS/` (50 files, including `Audits/` and `assets/ds.css`) | replaced | `public/DS`, generated from the product code by `scripts/reference/build.tsx`; the old audit reports stay here only |
| `public/templates/` (10 files) | replaced | `public/templates`, generated by `scripts/reference/build.tsx` |
| `public/sitemap/index.html` | replaced | `public/sitemap/index.html`, generated from `scripts/baseline-routes.mjs` by `scripts/reference/build.tsx` |
| `public/nhs-audit/` (51 files) | removed | nothing; a dated audit of the old system, archived and not rebuilt. Its `/nhs-audit` rewrite and the `/DS/Audits` rewrites and redirects were removed from `next.config.ts` |

## Baseline forms of files changed in place

Each file below still exists at its original path in a rebuilt form. The copy here is the file as it was at `813e42a`, written with `git show 813e42a:<path>`, so the before and after can be read side by side. `package-lock.json` is not copied: the removed and replaced packages are listed at the top of this index, and the full file is in history at `813e42a`.

Files archived above after being edited during the rebuild also hold their `813e42a` form.

| Original path | Reason | What replaced it |
| --- | --- | --- |
| `app/about/page.tsx` | changed | the rebuilt file at the same path |
| `app/apps/AppsDiscoveryClient.tsx` | changed | the rebuilt file at the same path |
| `app/apps/CatalogueClient.tsx` | changed | the rebuilt file at the same path |
| `app/apps/[slug]/[section]/page.tsx` | changed | the rebuilt file at the same path |
| `app/apps/[slug]/page.tsx` | changed | the rebuilt file at the same path |
| `app/catalogue/digital-therapeutics/page.tsx` | changed | the rebuilt file at the same path |
| `app/compare/CompareClient.tsx` | changed | the rebuilt file at the same path |
| `app/compare/page.tsx` | changed | the rebuilt file at the same path |
| `app/cookies/page.tsx` | changed | the rebuilt file at the same path |
| `app/funding/page.tsx` | changed | the rebuilt file at the same path |
| `app/gate/page.tsx` | changed | the rebuilt file at the same path |
| `app/layout.tsx` | changed | the rebuilt file at the same path |
| `app/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/after-appointment/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/during-appointment/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/during-appointment/what-is-expected-of-patients/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/guidance/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/preparing-to-recommend/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/preparing-to-recommend/using-nhs-healthstore/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/prior-to-appointment/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/products/manage/[productId]/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/products/manage/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/products/onboard/[formId]/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/products/onboard/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/products/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/published/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/published/products/[productId]/[section]/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/published/products/[productId]/check-answers/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/published/products/[productId]/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/published/products/[productId]/preview/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/published/supplier/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/statuses/page.tsx` | changed | the rebuilt file at the same path |
| `components/AppDetailSections.tsx` | changed | the rebuilt file at the same path |
| `components/Badges.tsx` | changed | the rebuilt file at the same path |
| `components/CompareToggleButton.tsx` | changed | the rebuilt file at the same path |
| `components/CookieConsentRoot.tsx` | changed | the rebuilt file at the same path |
| `components/DeploymentRegisterTable.tsx` | changed | the rebuilt file at the same path |
| `components/DeviceClassDetails.tsx` | changed | the rebuilt file at the same path |
| `components/FundingDirectoryCard.tsx` | changed | the rebuilt file at the same path |
| `components/NotFoundContent.tsx` | changed | the rebuilt file at the same path |
| `components/PageBreadcrumb.tsx` | changed | the rebuilt file at the same path |
| `components/PdpCommissioningSnapshot.tsx` | changed | the rebuilt file at the same path |
| `components/PdpSection.tsx` | changed | the rebuilt file at the same path |
| `components/PdpSectionNav.tsx` | changed | the rebuilt file at the same path |
| `components/PdpWhereLive.tsx` | changed | the rebuilt file at the same path |
| `components/ResetCookieConsentButton.tsx` | changed | the rebuilt file at the same path |
| `components/compare/CompareNarrativeTables.tsx` | changed | the rebuilt file at the same path |
| `components/eoi/journey/shared.tsx` | changed | the rebuilt file at the same path |
| `components/eoi/journey/steps/CheckAnswersStep.tsx` | changed | the rebuilt file at the same path |
| `components/eoi/journey/steps/ConfirmationStep.tsx` | changed | the rebuilt file at the same path |
| `components/eoi/journey/steps/DetailsStep.tsx` | changed | the rebuilt file at the same path |
| `components/eoi/journey/steps/StartStep.tsx` | changed | the rebuilt file at the same path |
| `components/eoi/journey/steps/SupportStep.tsx` | changed | the rebuilt file at the same path |
| `components/eoi/journey/steps/TimingStep.tsx` | changed | the rebuilt file at the same path |
| `components/eoi/journey/steps/VerifyStep.tsx` | changed | the rebuilt file at the same path |
| `components/home/CaseStudies.tsx` | changed | the rebuilt file at the same path |
| `components/home/HomeFragments.tsx` | changed | the rebuilt file at the same path |
| `components/home/HomePublicContent.tsx` | changed | the rebuilt file at the same path |
| `components/home/HomeStorytelling.tsx` | changed | the rebuilt file at the same path |
| `components/nhs/CountryAutocomplete.tsx` | changed | the rebuilt file at the same path |
| `components/nhs/NhsCharacterCount.tsx` | changed | the rebuilt file at the same path |
| `components/nhs/NhsFileUpload.tsx` | changed | the rebuilt file at the same path |
| `components/nhs/NhsRadios.tsx` | changed | the rebuilt file at the same path |
| `components/product/AssurancePassport.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpAssurancePassport.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpClinicalPublications.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpExpressInterestCallout.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpFrame.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpFundingLevers.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpGetInTouch.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpHowItHelps.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpHowToBuy.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpImplementation.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpInteroperability.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpLocalValue.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpNhsExperience.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpOverviewSummary.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpProblem.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpRegulatoryPosition.tsx` | changed | the rebuilt file at the same path |
| `components/product/PdpResources.tsx` | changed | the rebuilt file at the same path |
| `components/resources/GuidanceArticle.tsx` | changed | the rebuilt file at the same path |
| `components/storytelling/ProcessSteps.tsx` | changed | the rebuilt file at the same path |
| `components/storytelling/ProductHeroMedia.tsx` | changed | the rebuilt file at the same path |
| `components/storytelling/RemovablePill.tsx` | changed | the rebuilt file at the same path |
| `components/storytelling/SegmentedToggle.tsx` | changed | the rebuilt file at the same path |
| `components/storytelling/index.ts` | changed | the rebuilt file at the same path |
| `components/supplier-onboard/AnswerSummaryList.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-onboard/CheckAnswersPage.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-onboard/OnboardingConfirmationPage.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-onboard/SupplierOnboardingTaskList.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-onboard/TaskQuestionPage.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-onboard/TaskStubPage.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/AddAnotherList.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/CompanyCheckAnswers.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/CompanyConfirmation.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/CompanyInformationPage.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/CompanyQuestionPage.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/DashboardAttentionList.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/ManagedProductView.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/ManagedQuestionPage.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/OnboardingFormsTable.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/PathwayStepsEditor.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/PortalCardGrid.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/PortalGuard.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/PortalSkeletonPage.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/PortalStatusTag.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/ProductCheckAnswers.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/ProductPageCheckAnswers.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/ProductPageOverview.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/ProductPagePreview.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/ProductPageSectionEditor.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/ProductPageSummary.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/ProductSubmissionConfirmation.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/PublishedPageCheckAnswers.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/PublishedPageConfirmation.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/PublishedPageEditor.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/StatusTable.tsx` | changed | the rebuilt file at the same path |
| `components/supplier-portal/SupplierSignInForm.tsx` | changed | the rebuilt file at the same path |
| `components/ui/Button.tsx` | changed | the rebuilt file at the same path |
| `components/ui/Toast.tsx` | changed | the rebuilt file at the same path |
| `eslint.config.mjs` | changed | the rebuilt file at the same path |
| `lib/deploymentRegister.ts` | changed | the rebuilt file at the same path |
| `package.json` | changed | the rebuilt file at the same path |
| `tsconfig.json` | changed | the rebuilt file at the same path |
| `vitest.config.ts` | changed | the rebuilt file at the same path |
| `app/apps/[slug]/express-interest/details/page.tsx` | changed | the rebuilt file at the same path |
| `app/apps/[slug]/express-interest/support/page.tsx` | changed | the rebuilt file at the same path |
| `app/apps/[slug]/express-interest/timing/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/guidance/targeted-human-support/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/guidance/understanding-digital-capabilities/page.tsx` | changed | the rebuilt file at the same path |
| `app/resources/preparing-to-recommend/embedding-dtx-into-a-pathway/page.tsx` | changed | the rebuilt file at the same path |
| `app/supplier-portal/sign-in/page.tsx` | changed | the rebuilt file at the same path |
| `lib/pdpWorth.ts` | changed | the rebuilt file at the same path |
| `next.config.ts` | changed | the rebuilt file at the same path |
