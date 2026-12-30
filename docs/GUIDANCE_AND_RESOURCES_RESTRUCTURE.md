# Guidance and resources: restructure record

29 December 2026. Branch `guidance-and-resources-restructure`, from `nhs_ds`.

The resource library at `/resources` is now "Guidance and resources": a first page, 6 groups (each with a landing page) and 14 pages. Wording comes from `NHS HealthStore resource library.docx` (the copy with the "Additional content" section).

This branch has no `docs/migration/RECORD.md`, so this file is the record. On `main` the section uses NHS components only, so it has no entry in the component decision log.

## Where things are

| What | Where |
| --- | --- |
| Groups, page names, slugs, titles | `lib/guidanceLibrary.ts` |
| Page layout and side navigation | `components/resources/GuidancePage.tsx`, `GuidanceSideNav.tsx` |
| Content | `app/resources/<slug>/page.tsx` |
| Redirects from old URLs | `next.config.ts` |
| Removed pages and dropped content | `archive/2026-12-resource-library/INDEX.md` |

## Content changes

- Added the six pieces from "Additional content".
- Dropped "Clinician onboarding guidance", "For patients" and "For suppliers". All are archived.
- "North Lincolnshire" is now "North East Lincolnshire" in "Assessing a patient's digital capabilities".
- "How to escalate…" and "If a patient does not have the NHS App installed" are headings. The missing bracket in the first is closed.

## Live wording that differed from the file

The live pages added "(opens in a new tab)" to 5 links. The file does not have it, so it is gone and the links open in the same tab:

- "Read more from The King's Fund…" (Embedding digital therapeutics)
- "The King's Fund…", twice (Overcoming barriers)
- "Good Things Foundation" and "Digital Poverty Alliance" (Utilising local partners)

Everything else matched.

## Open decisions

| Decision | Default applied |
| --- | --- |
| "Fallbacks and non-digital routes" has no content | Heading and placeholder line kept as in the file |
| The two example workflows have no diagrams | Shown as on the live page: heading and sentence only |
| Home page called the library "Deployment toolkit" | Link text changed to "Guidance and resources" on 30 December 2026. The link went to `#` and now goes to `/resources` |
| Page slugs | Page name in kebab case |
| Old section pages and "Clinician onboarding guidance" have no new page | Redirect to `/resources` |
| `/resources/case-studies` (hidden page, linked from the home page component) | Redirects to "Case studies and best practice" instead of `/resources` |
| Side navigation on small screens | Inside an NHS Details component. Its summary is the navigation's label (see the trial below) |

## Changes since

- 30 December 2026: the side navigation was matched to the product pages' one on the `nhs_ds` branch, at the owner's request. On `main` the product pages use the NHS Contents list (see the next entry). It first copied the NHS service manual's `app-side-nav`. The page uses a two-column layout, with text held to the NHS reading width.
- 30 December 2026, `main` only: the side navigation is now the NHS Contents list on the NHS one-third and two-thirds grid, the same as the product pages on `main`. The current page is bold text, not a link. The list has no visible heading, and shows above the content on small screens instead of inside a Details component. The `nhs_ds` branch keeps the earlier design.
- 30 December 2026: on `nhs_ds`, side navigation headings use the NHS service manual's side navigation heading colour (`--text-muted`, `#4c6272`).
- 30 December 2026: each of the 6 groups has a landing page, at the owner's request. This replaces the original rule that groups have none. The trial below gives them short slugs and links them.

## Trial: two-level side navigation

30 December 2026. Branch `guidance-two-level-navigation`, from `guidance-and-resources-restructure`.

- First page: the side navigation lists the 6 groups, each linking to its landing page.
- Landing pages and content pages: the side navigation lists only the pages in that group.
- The `nav` label is the group name, or "Guidance and resources" on the first page.
- Content page breadcrumbs include the group, linking to its landing page.
- The first page's body, the 14 content pages and their URLs are unchanged.

| Group | Landing page |
| --- | --- |
| About digital therapeutics and NHS HealthStore | `/resources/about-digital-therapeutics` |
| Set up digital therapeutics in your service | `/resources/set-up-your-service` |
| Prescribe a digital therapeutic to a patient | `/resources/prescribe-to-a-patient` |
| Help patients get started | `/resources/help-patients-get-started` |
| Follow-up and long-term management | `/resources/follow-up` |
| Case studies | `/resources/nhs-case-studies` |

Defaults applied:

| Decision | Default applied |
| --- | --- |
| Slug for "Case studies" | `nhs-case-studies`. `case-studies` already redirects to "Case studies and best practice" |
| Group name above the links | Kept as a plain heading on landing and content pages. The first page has no heading |
| Current page on a landing page | Nothing is marked, because the landing page is not in its own list |
| Small screens | Details component kept. Its summary is the navigation's label |

To go back to the single list, use `archive/2026-12-resource-library/components/resources/GuidanceSideNav.tsx` and restore the `hs-guidance-nav__group` styles from git.

## Headings that nearly repeat the page name

- "Overcoming barriers to using digital therapeutics (DTx)"
- "If a patient chooses not to use a digital therapeutic (DTx)"
