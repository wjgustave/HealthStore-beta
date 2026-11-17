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

## Related settings notes

These are recorded so they are not lost. They are not a second colour exception.

- NHS has no surface colour. GOV.UK surface background uses the NHS template background, surface text uses the NHS text colour, and surface border uses the NHS border colour.
- GOV.UK components ask for type points 24, 27 and 80. Those names are not on the NHS scale. They use the NHS sizes for 22, 26 and 64 so the stylesheet compiles.
- `$govuk-spacing-points` is the NHS scale. `$govuk-spacing-responsive-scale` is a separate `!default` map and still has the GOV.UK pixel values.
