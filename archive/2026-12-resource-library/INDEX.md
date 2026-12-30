# Archive index: resource library

Pages removed on 29 December 2026, when the resource library became "Guidance and resources". Moved with `git mv`, so each file keeps its history. Nothing in this folder is compiled, linted or served.

The new structure is in `lib/guidanceLibrary.ts`. The old URLs redirect from `next.config.ts`.

## Content dropped for now

This content is not on the new site. Bring it back from these files.

| Content | Archived file |
| --- | --- |
| "For patients" (part of "What The NHS HealthStore is") | `app/resources/preparing-to-recommend/what-the-nhs-healthstore-is/page.tsx` |
| "For suppliers" (part of "What The NHS HealthStore is") | `app/resources/preparing-to-recommend/what-the-nhs-healthstore-is/page.tsx` |
| "Clinician onboarding guidance" (whole page) | `app/resources/preparing-to-recommend/clinician-onboarding-guidance/page.tsx` |

## Pages and components

| Original path | Reason | What replaced it |
| --- | --- | --- |
| `app/resources/page.tsx` | replaced | new first page at the same path |
| `app/resources/{guidance,preparing-to-recommend,prior-to-appointment,during-appointment,after-appointment}/page.tsx` | removed | nothing. They redirect to `/resources` |
| `app/resources/*/section.ts` | removed | groups in `lib/guidanceLibrary.ts` |
| `app/resources/*/*/page.tsx` (22 articles) | moved | 21 are now on the 14 new pages, 1 was dropped. See the redirects in `next.config.ts` |
| `components/resources/GuidanceArticle.tsx` | replaced | `components/resources/GuidancePage.tsx` and `DoDontList.tsx` |
| `app/styles/_src/app-side-nav.scss` | replaced on 30 December 2026 | the product side navigation styles, `hs-on-this-page` in `app/globals.css` |
| `components/resources/GuidanceSideNav.tsx` (single list of 14 pages) | replaced on 30 December 2026, as a trial. This is a copy | the two-level version at the same path |
