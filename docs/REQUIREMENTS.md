# HealthStore — Basic requirements

A plain-language summary of what the HealthStore prototype shows today.

**Status:** Interactive prototype. Content is curated and indicative. It is not a live buying system.

---

## 1. Who uses it

A visitor enters a shared password at `/gate`, then browses the site. The header is About, Product catalogue, Comparison tool, and Guidance and resources.

The supplier portal at `/supplier-portal` is a separate area for a supplier to maintain their company and product pages.

---

## 2. Pages

### Home

What the store addresses, how it works, the conditions it supports, and case studies. The action link reads "Resources and guidance" and opens Guidance and resources.

### Product catalogue

`/catalogue` links to one page per condition or pathway. Each page lists the products available to commission, with a card, a maturity tag where one is shown, and an "Add to compare" checkbox.

### Product pages

A product with a curated narrative opens at `/apps/{slug}`. The heading is the product name, then "{supervision model} for {conditions}", then "Supplied by {supplier}" as a link. The page continues with the summary, the problem, and how the product helps.

Later pages sit in the side navigation and end with previous and next links. They cover local impact and value (where the product has a model), assurance, implementation, peer and patient experience, procurement, get commissioning support, and resources.

COPD local impact uses an admissions model. Gro Health HeartBuddy uses a cardiac rehab uptake model.

Get commissioning support leads into the expression-of-interest pages under `/apps/{slug}/express-interest`.

### Comparison tool

Up to three products, all for the same condition. Each product is one column. The column widths use NHS width classes.

### Guidance and resources

Articles grouped for someone preparing to recommend a product, and for before, during and after an appointment.

### Cookies

Explains storage and analytics, with a control to change the stored choice.

---

## 3. Content

Catalogue and product content comes from structured JSON in `content/`. Product narratives are written as described in [PRODUCT_NARRATIVE_AUTHORING.md](PRODUCT_NARRATIVE_AUTHORING.md).

---

## 4. Non-functional notes

Built with Next.js (App Router), React and TypeScript, styled with the NHS design system.

Accessibility: skip link, landmarks, breadcrumb, and keyboard-accessible forms.

---

*When behaviour changes, update this summary and the matching rows in [BA_REQUIREMENTS_BASELINE.md](BA_REQUIREMENTS_BASELINE.md).*
