# Catalogue: a page for each condition and pathway

Changed 25 November 2026.

## What changed

Each condition or pathway in the product catalogue now has its own page. A commissioner who selects the COPD card in the catalogue lands on a COPD and pulmonary rehab page that lists only the products for that pathway.

Before this change, every condition card opened one shared list, Digital therapeutics, with a filter already applied. That list also had a filter panel for switching condition, and the catalogue had a "See all digital therapeutics" link to the unfiltered list.

The journey is now one step shorter and every page has one job:

- the catalogue is where you choose a condition or pathway;
- the condition or pathway page is where you choose a product;
- the product page is where you decide whether to commission it.

## The flow, before and after

```mermaid
flowchart LR
  subgraph before [Before]
    catA["Product catalogue /catalogue"] --> dtx["Digital therapeutics, filtered /catalogue/digital-therapeutics?condition=copd"]
    catA -->|"See all digital therapeutics"| dtxAll["Digital therapeutics, all products"]
    dtx --> pdpA["Product page /apps/mycopd"]
    dtxAll --> pdpA
  end
  subgraph after [After]
    catB["Product catalogue /catalogue"] --> copd["COPD and pulmonary rehab /catalogue/copd-and-pulmonary-rehab"]
    catB --> cardiac["Cardiac rehabilitation /catalogue/cardiac-rehabilitation"]
    copd --> pdpB["Product page /apps/mycopd"]
    cardiac --> pdpC["Product page /apps/myheart"]
  end
```

In words:

| Step | Before | After |
| --- | --- | --- |
| 1 | Open the Product catalogue | Open the Product catalogue |
| 2 | Select a condition card, which opens Digital therapeutics with that condition filtered | Select a condition or pathway card, which opens that condition or pathway's page |
| 3 | Optionally change the filter, apply it, or clear it to see every product | Read the products for that pathway |
| 4 | Select a product | Select a product |

## Addresses

| Page | Address |
| --- | --- |
| Product catalogue | `/catalogue` |
| COPD and pulmonary rehab | `/catalogue/copd-and-pulmonary-rehab` |
| Cardiac rehabilitation | `/catalogue/cardiac-rehabilitation` |

The old addresses are not redirected. They show the "Page not found" page:

| Old address | What happens now |
| --- | --- |
| `/catalogue/digital-therapeutics` | Page not found |
| `/catalogue/digital-therapeutics?condition=copd` | Page not found |
| `/catalogue/digital-therapeutics?condition=cardiac_rehab` | Page not found |
| `/catalogue?condition=copd` | Shows the Product catalogue. The query is ignored. |

## What a condition or pathway page contains

- The page trail: Product catalogue, then the condition or pathway.
- The condition or pathway name as the main heading, for example "COPD and pulmonary rehab".
- One sentence that says what the pathway covers.
- A card for each product on the pathway that is available to commission, in alphabetical order. Each card has the logo, product name, supplier, the line "{supervision model} for {conditions}" (for example "Self-management for COPD and pulmonary rehab"), a short description, any maturity badge, "View product details", and a small "Add to compare" checkbox whose hint shows how many of the 3 compare slots are free. When the comparison tool is full, or in use for another condition, the checkbox is disabled and the hint says why. <span style="background:#cce5ff">Each card is a list item holding an NHS card `div`, so a screen reader announces the list item and then the product heading, without an extra "article" announcement.</span> <span style="background:#cce5ff">Rule for all product cards, on every condition or pathway page (and supplier pages, which use the same card): the product name heading is plain text, not a link. "View product details" is the only link to the product page, and its `aria-label` reads `"View product details for {product name}"` with the full product name, for example "View product details for Gro Health HeartBuddy". This keeps the heading structure clean and gives each card one link with a unique, descriptive name for screen reader navigation. New products and new condition pages get this automatically from `components/catalogue/ProductCard.tsx`.</span> <span style="background:#cce5ff">When the "Add to compare" box is ticked or unticked, a screen reader reads the new state and then the new slot count, for example "ticked, 2 of 3 compare slots available". Screen readers do not re-read the checkbox hint when the state changes, so the count is sent to one shared, visually hidden status region (`role="status"`) in `components/CompareBasketProvider.tsx`. The message is cleared when the user moves to another page.</span>

The pages have no filter panel and no result count. Each page holds only one pathway's products, so there is nothing to filter.

COPD and pulmonary rehab share one page, as they already shared one card. A product tagged with either condition appears on it.

## The catalogue page

The catalogue keeps its "Digital therapeutics" section with one card per condition or pathway, and its "Coming soon" list for pathways without products yet. The cards now open the condition or pathway pages. The "See all digital therapeutics" link is removed. <span style="background:#cce5ff">Each condition or pathway card link carries an `aria-label` in the form `"{condition} digital therapeutics"` (for example `"COPD and pulmonary rehab digital therapeutics"`), so screen readers announce what the card opens. This applies automatically to any new condition or pathway card added to the catalogue.</span>

## Product page trail

Product pages and their section pages now show the condition or pathway in the page trail:

- Before: Product catalogue > Digital therapeutics > myCOPD
- After: Product catalogue > COPD and pulmonary rehab > myCOPD

## Other links that changed

The two pathway buttons on the home page, "COPD and pulmonary rehab" and "Cardiac rehabilitation", open the new pages.

## Adding a new condition or pathway

Pathways are listed in `lib/cataloguePathways.ts`, with their address, name, the condition tags they cover and their one-sentence introduction. Every condition the catalogue shows already has an entry. A condition gets its page, and its card on the catalogue, automatically once it has at least one product that is available to commission. Until then it appears in the "Coming soon" list and its address shows "Page not found".

To add a brand new condition, add it to `content/conditions/conditions.json` and `lib/visibleConditions.ts`, then add a pathway entry to `lib/cataloguePathways.ts`.

## Open question

There is no longer a single page that lists every digital therapeutic. If commissioners need one, it will be designed separately.

## Where this is recorded

- Code:
  - `lib/cataloguePathways.ts`
  - `app/catalogue/[pathway]/page.tsx`
  - `app/catalogue/page.tsx`
  - `app/apps/AppsDiscoveryClient.tsx`
  - `components/catalogue/ProductCard.tsx`
- Screen inventory: `docs/migration/RECORD.md`, under Catalogue and Condition and pathway pages.
- Sitemap: `public/sitemap/index.html`, generated from `scripts/reference/sitemap-on.json`.
- Information architecture overview: `exports/site-information-architecture.html`.
