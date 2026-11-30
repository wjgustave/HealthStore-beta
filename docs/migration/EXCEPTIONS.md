# Exception log

Accepted differences from the design-system rebuild plan. Each row says what is different, why settings or components cannot remove it, and what a person sees.

## E1. GOV.UK palette black

Accepted by the owner on 16 November 2026. Decision D13.

| | |
| --- | --- |
| What | Compiled `app/styles/govuk.scss` still contains `#0b0c0c`. |
| Where | Accordion hover (text and chevron), the secondary GOV.UK button text, and the grey GOV.UK tag. |
| Reason | Those rules call `govuk-colour("black")`. In GOV.UK Frontend 6.6.0 the palette variable `$govuk-palette` is private and is not declared `!default`, so `govuk.scss` cannot point it at the NHS black. The functional colours (brand, text, links, focus, error, success and the rest) are already the NHS applied colours. |
| Impact | Those three places use GOV.UK black `#0b0c0c` instead of NHS black `#212b32`. Both are black text or icons on a light background. The difference is not a new colour meaning, and it is not the only signal for a status. Focus yellow, links and brand blue in the same stylesheet are the NHS colours. `#1d70b8`, `#ffdd00` and `GDS Transport` are absent. |
| What we will not do | Edit `.govuk-*` rules or change files inside `node_modules`. The plan allows restyling only through settings. |

## E2. Dismiss control on the notification banner

Decision D5. Neither NHS.UK Frontend 10.7.2 nor GOV.UK Frontend 6.6.0 ships a dismiss control.

| | |
| --- | --- |
| What | A button inside the notification banner content, after the message. |
| Control | `<button type="button">` with the visible text "Dismiss this message". Class `nhsuk-button nhsuk-button--secondary nhsuk-button--small`. |
| Behaviour | Dismiss removes the banner and moves focus to the page `h1`, which is given `tabindex="-1"`. The banner is not on a timer. Changing route clears it. Form errors stay on the error summary. |
| Why an exception | The banner markup and roles are the official component. The button is the only addition. |

## E3. Page font family set in app.scss

Found 17 November 2026. Decision D8 (self-hosted Frutiger) made it necessary.

| | |
| --- | --- |
| What | `app/styles/app.scss` sets `html { font-family: $nhsuk-font-family; }`, and the NHS print family in print. |
| Reason | In NHS.UK Frontend 10.7.2, `core/elements/_page.scss` applies `$nhsuk-font-family` to `html` only inside the same condition that emits the NHS `@font-face` rules for the CDN font files. D8 turns those rules off (`$nhsuk-include-font-face: false`) so the site loads its own Frutiger files. Turning them off also drops the font family, and no other setting restores it. |
| Impact | Before this rule, every page from the phase 1 shell onwards rendered in the browser's default serif font, because NHS components inherit the family from `html`. With the rule, pages use Frutiger with the Arial fallback, as the NHS stylesheet would. The value is the NHS variable, so no family name is hard-coded. |
| What we will not do | Turn the NHS `@font-face` rules back on. They point at the NHS font CDN and at file names the product does not host. |

## E4. Impact charts

Decision D11. Phase 4, 17 November 2026.

| | |
| --- | --- |
| What | `components/exceptions/charts/HorizontalBarChart.tsx` and `BeforeAfterImpact.tsx`, used by `components/exceptions/product/LusciiImpactCharts.tsx` and `MycopdImpactCharts.tsx` on the Local impact and value section of product pages. |
| Why no component fits | Neither NHS.UK Frontend 10.7.2 nor GOV.UK Frontend 6.6.0 has a chart or data-visualisation component. The NHS table is the closest, and it is used as the text equivalent. |
| Built from | NHS card around each chart, NHS details and responsive table (`ChartTable.tsx`) for the figures. Bars are HTML `div`s with `app-chart__*` classes. Colours come from `nhsuk-colour()` and NHS applied colour variables in `app.scss`. The bar width is the only inline style, as a percentage. |
| Text equivalent | Every label and figure is visible text. The bars are `aria-hidden`. Each chart has a "View as table" details with a captioned table that has column headers. When a bar is shown without row text, the track has `role="img"` and a label that states the figure. |
| Keyboard and focus | The only interactive element is the details summary, which keeps the NHS focus style. |
| Reduced motion | No animation or transition. |
| Forced colours | Bars, tracks, swatches and tiles get a `CanvasText` border, so they stay visible when backgrounds are removed. The "avoided" pattern uses a dashed border. |
| Impact | Charts look like NHS cards with flat NHS-coloured bars. The previous charts used product colours, shadows and custom type. |

## E5. Pathway diagram

Decision D11. Phase 4, 17 November 2026.

| | |
| --- | --- |
| What | `components/exceptions/PathwayDiagram.tsx`, on the How it helps section of product pages and in the supplier portal pathway editor and preview. |
| Why no component fits | There is no NHS or GOV.UK component for comparing two sequences side by side. The NHS task list and contents list describe progress or navigation, not a change between two pathways. |
| Built from | Two ordered lists, each under a heading. New and changed steps carry an NHS tag with the words "New" or "Changed". Columns and steps use `app-pathway__*` classes with NHS colours and spacing. |
| Text equivalent | The steps are real list items. The arrows are `aria-hidden`. A "Text-only pathway description" details gives both pathways as sentences, with changes in brackets. |
| Keyboard and focus | The only interactive element is the details summary. |
| Reduced motion | No animation. The divider arrow rotates for small screens with a static transform. |
| Forced colours | Columns and steps get a `CanvasText` border. The change is also stated in the tag text, so colour is not the only signal. |
| Impact | Same information and order as before, in NHS type and colours. |

## E6. Video embeds

Phase 4, 17 November 2026.

| | |
| --- | --- |
| What | `components/exceptions/ProductVideos.tsx`, on the Resources section of product pages. |
| Why no component fits | Neither design system has a video component. |
| Built from | A list of YouTube iframes, each with a title, and below each a link to the video on YouTube. Layout classes `app-video-list` and `app-video`. Two columns from tablet. |
| Text equivalent | The iframe `title` is the video title. The link gives a route to the video outside the embed. |
| Keyboard and focus | YouTube's own player controls inside the iframe. The link has the NHS focus style. |
| Reduced motion | Videos do not autoplay. |
| Forced colours | No custom colour is relied on. |
| Impact | The previous custom card and thumbnail overlay are gone. Each video plays in place. |

## E7. `aria-expanded` on NHS radios that reveal content

Found 17 November 2026 by the automated accessibility check (plan section 13, item 5).

| | |
| --- | --- |
| What | axe-core reports `aria-allowed-attr` on a radio button that reveals a conditional question. The first case is "Other" on the intended-use question (`#b1-intended-use-other`) in the supplier portal value proposition task, for onboarding and for managing a product. |
| Where it comes from | NHS.UK Frontend 10.7.2, `common/index.mjs`, sets `aria-expanded` on every radio and checkbox that controls conditional content when its radios or checkboxes script starts. The product markup matches the package template, which has no `aria-expanded`. ARIA 1.2 allows `aria-expanded` on a checkbox, so only radios are reported. |
| Reason | The plan keeps every `aria-*` the design system outputs and forbids editing `node_modules`. Removing the attribute after the NHS script runs would undo package behaviour and would be custom ARIA. |
| Impact | Screen readers that honour the attribute announce "collapsed" or "expanded" on the radio, which says whether the follow-up question is showing. Others ignore it. The conditional question still appears after the radio in reading and tab order, and works with JavaScript off. No user is blocked. |
| How the check treats it | `scripts/a11y-check.mjs` lists it as a known design-system finding: it stays in `docs/migration/a11y/axe.json` under `known` and does not fail the run. Any other violation fails the run. |
| Follow-up | Suggested NHS design system backlog item: set `aria-expanded` on checkboxes only, or move it to an attribute radios allow. GOV.UK Frontend 6.6.0 sets it on radios in the same way, so the item applies to both systems. Listed in the open items in `RECORD.md`. Screen reader behaviour is a human check and is not marked as passed. |

## E8. Production build uses webpack

Found 17 November 2026 while running the build check (plan section 13, item 9).

| | |
| --- | --- |
| What | `package.json` `build` is now `next build --webpack`. It was `next build`, which uses Turbopack in Next.js 16.1.7. |
| Reason | NHS.UK Frontend 10.7.2 compiles a `@container scroll-state(scrollable: inline)` rule for the scroll container, used by tables. The Turbopack CSS parser in Next.js 16.1.7 rejects `scroll-state()` and the build stops with an internal error. The webpack CSS pipeline accepts it. The baseline already ran the development server with `next dev --webpack`, so development and production now use the same bundler. |
| Impact | None for users: the same CSS and JavaScript ship. Builds take a few seconds longer. The NHS stylesheet is not edited and nothing is removed from it. The existing `dev:turbo` script stops on the same rule, so `dev` (webpack) is the development command. |
| Review | Return to `next build` when Turbopack parses `scroll-state()`. Listed in the open items in `RECORD.md`. |

## E9. Header navigation before the NHS header script runs

Found 17 November 2026. It caused the intermittent axe `color-contrast` findings at 320px recorded on the same day.

| | |
| --- | --- |
| What | On narrow screens, until the NHS header script runs, the header navigation sits on one line and runs past the right edge of the viewport. The page can scroll sideways, and the links past the edge have white text over the page background. Once the script runs, those links move into the More menu. |
| Reason | NHS.UK Frontend 10.7.2 lays the navigation out for its script as soon as the body has the `nhsuk-frontend-supported` class. Its own header fixture behaves the same way before its script runs: axe reports three contrast findings and the page is 698px wide at a 320px viewport. In this product the script starts after React hydrates the page (`components/nhsuk/DesignSystemInit.tsx`), so the gap is longer than on a static NHS page, and longer again on a busy development server. Starting the script before hydration would change the header markup under React and bring back the crash fixed in phase 5. |
| Impact | For a moment while a page loads on a small screen, some menu items are off the right edge and could be scrolled to. Keyboard and screen reader users can reach every link throughout. With JavaScript off, the navigation wraps on the blue header and passes. A production build hydrates quickly, so the gap is short. `scripts/a11y-check.mjs` now waits for the header script to mark the header as ready before it runs axe. |
| Review | Check the gap on a production deployment at 320px with a throttled connection. Suggest to the NHS design system that the navigation wraps until its script has run. Listed in the open items in `RECORD.md`. |

## E10. Full-width white bands on the home page

Added 17 November 2026 at the owner's request, after the NHS Notify home page (notify.nhs.uk).

| | |
| --- | --- |
| What | The home page is a run of full-width bands: the NHS hero in blue, then sections that alternate white and the page grey. `app/styles/app.scss` has one rule, `.app-band { background-color: nhsuk-colour("white"); }`. Each band holds an NHS width container and main wrapper. |
| Reason | NHS.UK Frontend has no full-width section background. The plan allows `app.scss` rules for exceptions only, so the white band is recorded here. The blue band is the NHS hero, which is built to span the page, and the grey bands are the NHS page background, so neither needs a rule. The home page replaces the template's `main` block so the bands can reach the edges, which the NHS template allows (`components/app/SiteShell.tsx`). |
| Impact | One `app-` class with one NHS colour. No NHS or GOV.UK class is restyled. The cards on white bands keep their NHS border, so they stay distinct. Every other page keeps the standard template. |
| Review | Remove if the NHS design system adds a section or band pattern. |

Not exceptions, after review: the "What it could be worth" figures are an NHS summary list (`components/product/PdpWorthTiles.tsx`). The catalogue loading skeleton is gone because the catalogue now renders on the server with its data, so there is no loading state to show.

## E11. Comparison count on the header link

Added 17 November 2026 at the owner's request. The count had been written into the link as "Comparison tool, 2 selected".

| | |
| --- | --- |
| What | When the comparison has products, the Comparison tool link shows the number in a dark blue circle. The words stay "Comparison tool". The link's accessible name is "Comparison tool, {count} selected", and the circle is hidden from assistive technology. |
| Reason | NHS.UK Frontend navigation items are text. The circle is the indicator the product used before the rebuild. It is an `app-` element in `app/styles/app.scss`. The circle is NHS dark blue (`nhsuk-colour("dark-blue")`, `#003087`) with white text. One NHS selector is set: the link underline is removed when the circle is present, so the line does not run through it. The words keep their own underline. |
| Impact | The header link shows a count again. No other navigation item changes. |
| Review | Remove the circle if the NHS header gains a count or notification. |

## E12. Hero illustration lined up with the introduction

Added 17 November 2026 at the owner's request.

| | |
| --- | --- |
| What | From the desktop breakpoint, the home page heading, introduction and button take two-thirds of the row and the illustration takes one-third. The bottom of the illustration lines up with the bottom of the button. Below that breakpoint the picture stays under the button. |
| Reason | The NHS hero is one column of text. NHS grid columns are the same two-thirds and one-third split, and they line up at the top. `app-hero` in `app/styles/app.scss` is a grid from the desktop breakpoint, using the NHS gutter, so the illustration can sit at the bottom of the button. |
| Impact | Full-width screens only. Narrow screens keep the same order: heading, introduction, button, picture. No NHS class is restyled. |
| Review | Remove the `app-hero` rules if the NHS hero gains a way to align an image with a line of text. |

## E13. "How it works" numbers in a circle

Added 17 November 2026 at the owner's request, after the numbers on the NHS Notify home page (notify.nhs.uk).

| | |
| --- | --- |
| What | Each step under "How it works" shows its number in an NHS blue circle with white text, beside the step heading. The step text lines up with the heading, not with the circle. |
| Reason | The NHS numbered list is a plain decimal. Notify draws the number as a circle: `2em` by `2em`, NHS blue `#005eb8` (`nhsuk-colour("blue")`), white text, and a `50%` radius. The heading offset and the text indent use the same ems as Notify (`0.3em`, `1.5em`, `5.5em`, title width `85%`). The list's own marker is turned off on this list only, through an `app-` class, so the circle is the only number. No NHS class is restyled. |
| Impact | The home page steps only. Other numbered lists stay as they are. |
| Review | Remove the circles if the NHS numbered list gains a circle. |

## E14. Featured case study photograph

Added 17 November 2026 at the owner's request.

| | |
| --- | --- |
| What | Each of the two home case study images is cropped to the same short band, three times as wide as it is tall. The face in the featured photograph stays in the frame. |
| Reason | The two cards sit in one row, each in a one-half column, and they are the same size. The photographs are different shapes. An NHS card image shows the whole picture, so the portrait was much taller than the other. The crop is an `app-` rule on these images. |
| Impact | The two cards share one image height. The pictures are cropped, not squashed. |
| Review | Remove the crop if the photographs are replaced with images that already match. |

## E15. Full-contrast hint on a disabled compare checkbox

Added 25 November 2026 at the owner's request.

| | |
| --- | --- |
| What | When the "Add to compare" checkbox is disabled, its item hint keeps full opacity. The label and the box keep the NHS disabled fading. The hint has the `app-disabled-hint` class, which the NHS checkboxes template accepts through `hint.classes`; the rule in `app.scss` sets `opacity: 1 !important`. |
| Reason | NHS fades the hint of a disabled checkbox to half opacity. The hint is the only explanation of why the box is disabled ("All slots are in use, remove a DTx to add another" or "Comparison tool is being used by another condition. Clear Comparison tool to add to compare"). At half opacity the secondary text colour is about 2.5:1 against white, below the 4.5:1 WCAG AA asks for text. |
| Impact | The reason reads in the standard hint colour. The markup is the NHS template markup. |
| Review | Remove the rule if the NHS checkboxes stop fading the hint of a disabled item, or if the compare checkbox stops being disabled. |

## E16. Side navigation on product section pages

Added 27 November 2026 at the owner's request.

| | |
| --- | --- |
| What | The menu of a product's section pages (`components/PdpSectionNav.tsx`) is a copy of the NHS service manual's own side navigation, with its markup and class names: an `app-side-nav` nav, an `h2` heading (`app-side-nav__heading`) with the product name, and an `nhsuk-list` of links (`app-side-nav__item`, `app-side-nav__link`). The current page keeps its link, in bold with a 4 pixel NHS blue bar on its left (`app-side-nav__item--current`). The rules in `app.scss` copy the service manual's values with NHS mixins and tokens: 16 then 19 pixel links that are underlined on hover from desktop width, a grey bold 16 then 19 pixel heading, no visited colour. It replaces the NHS contents list in the one-third column. |
| Reason | No NHS.UK frontend, GOV.UK Frontend or NHS App frontend package publishes a side navigation. The NHS service manual (`app-side-nav`) and NHS Notify (`nhsnotify-side-nav`) each keep their own copy of this design. The owner chose the service manual's version because its heading is a real `h2`, which screen reader users can jump to; NHS Notify's section labels are list items. |
| Differences from the service manual | The heading labels the nav (`aria-labelledby`) and the current link has `aria-current="page"`; the service manual has neither. The service manual hides its side bar below desktop width because it has a separate mobile menu. Here the nav stays at every size, above the content below desktop, because it is the only way between a product's section pages. The column is the NHS one-third grid column, not the service manual's fixed 252 pixel side bar. |
| Impact | Section links read as a navigation list with a visible product heading, the same as on the service manual. Keyboard focus uses the NHS link focus style. In forced colours the links use system link colours and the current bar stays visible as a border. |
| Review | Replace it with the published component if the NHS design system adds a side navigation, or return to the NHS contents list. |

## Related settings notes

These are recorded so they are not lost. They are not a second colour exception.

- The cookie banner buttons are GOV.UK buttons. Their background is GOV.UK green `#0f7a52` with the `#083d29` shadow, read from the GOV.UK palette, which is not a setting. The owner chose to keep the GOV.UK cookie banner with its green buttons. Main actions in the product use the NHS brand button (D1).
- NHS has no surface colour. GOV.UK surface background uses the NHS template background, surface text uses the NHS text colour, and surface border uses the NHS border colour.
- GOV.UK components ask for type points 24, 27 and 80. Those names are not on the NHS scale. They use the NHS sizes for 22, 26 and 64 so the stylesheet compiles.
- `$govuk-spacing-points` is the NHS scale. `$govuk-spacing-responsive-scale` is a separate `!default` map and still has the GOV.UK pixel values.
