# NHS Commissioner DTx Store

A commissioner decision-support tool for NHS digital health technology procurement. Built on Next.js with a full static export.

## What's included

- **Homepage** — what the store addresses, how it works, the conditions it supports, and case studies
- **Product catalogue** (`/catalogue`) — one page per condition or pathway, with a card for each product that is available to commission
- **Product pages** (`/apps/[slug]`) — a first page (the product, who it is for, and who supplies it), then section pages such as local impact and value, assurance, implementation, NHS experience, procurement and commissioning support
- **Comparison tool** (`/compare`) — up to three products for the same condition, read down NHS-width columns
- **Guidance and resources** (`/guidance-and-resources`)
- **Supplier portal** (`/supplier-portal`)

## Apps in the catalogue

**COPD and pulmonary rehab:** myCOPD · Luscii  
**Cardiac rehab:** myHeart · Gro Health HeartBuddy

## Site password

The prototype asks for a shared password at `/gate` before the rest of the site. The supplier portal has its own sign-in.

## Quick start

```bash
# Install dependencies
npm install

# Development server
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm run start
# → http://localhost:3000
```

## Tech stack

- **Next.js 16** (App Router, server-rendered)
- **NHS.UK frontend** and **GOV.UK frontend**
- **TypeScript**

## Content

Catalogue and product content lives in `/content/` as JSON. Product narratives are described in `docs/PRODUCT_NARRATIVE_AUTHORING.md`. To add a product, follow `ADDING_APPS.md`.

## Important note

This is a prototype based on publicly available information as of March 2026. All information should be verified with suppliers before use in formal commissioning or procurement processes.

Styles come from the NHS design system. Product styles are in `app/styles/app.scss`.
