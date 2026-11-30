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
- A card for each product on the pathway, in alphabetical order. Each card has the logo, product name, supplier, the line "{supervision model} for {conditions}" (for example "Self-management for COPD and pulmonary rehab"), a short description, any maturity badge, "View product details", and a small "Add to compare" checkbox whose hint shows how many of the 4 compare slots are free. When the comparison tool is full, or in use for another condition, the checkbox is disabled and the hint says why. These are the same cards the old list used.
- "Not on the Commissioning Store": products that are on the market but are not available to commission through the NHS HealthStore. Wellinks is listed here on the COPD page. The section appears only when a pathway has such a product.

The pages have no filter panel and no result count. Each page holds only one pathway's products, so there is nothing to filter.

COPD and pulmonary rehab share one page, as they already shared one card. A product tagged with either condition appears on it.

## The catalogue page

The catalogue keeps its "Digital therapeutics" section with one card per condition or pathway, and its "Coming soon" list for pathways without products yet. The cards now open the condition or pathway pages. The "See all digital therapeutics" link is removed.

## Product page trail

Product pages and their section pages now show the condition or pathway in the page trail:

- Before: Product catalogue > Digital therapeutics > myCOPD
- After: Product catalogue > COPD and pulmonary rehab > myCOPD

A product whose condition has no page yet, such as Sleepio for insomnia, shows Product catalogue > Sleepio.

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
