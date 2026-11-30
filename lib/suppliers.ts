import { getAllApps, type App } from '@/lib/data'

/** A supplier with at least one product in the catalogue, built from its products' records. */
export type Supplier = {
  slug: string
  name: string
  contactName?: string
  contactEmail?: string
  website?: { label: string; url: string }
  products: App[]
}

/** URL segment for a supplier: the name without any bracketed note, in lowercase words joined by hyphens. */
export function supplierSlug(name: string): string {
  return name
    .replace(/\([^)]*\)/g, '')
    .replace(/&/g, ' and ')
    .replace(/\./g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getSuppliers(): Supplier[] {
  const bySlug = new Map<string, Supplier>()
  for (const app of getAllApps()) {
    if (!app.supplier_name) continue
    const slug = supplierSlug(app.supplier_name)
    const supplier: Supplier = bySlug.get(slug) ?? { slug, name: app.supplier_name, products: [] }
    supplier.products.push(app)
    supplier.contactName ??= app.supplier_contact_name || undefined
    supplier.contactEmail ??= app.supplier_contact_email || undefined
    if (!supplier.website) {
      const site = (app.demo_variants ?? []).find((v: { type?: string }) => v.type === 'website')
      if (site?.url) supplier.website = { label: new URL(site.url).hostname.replace(/^www\./, ''), url: site.url }
    }
    bySlug.set(slug, supplier)
  }
  return [...bySlug.values()]
}

export function getSupplier(slug: string): Supplier | undefined {
  return getSuppliers().find((s) => s.slug === slug)
}

/** The supplier page for a product, or undefined when its supplier has no products in the catalogue. */
export function supplierPathForApp(app: App): string | undefined {
  if (!app.supplier_name) return undefined
  const supplier = getSupplier(supplierSlug(app.supplier_name))
  return supplier ? `/suppliers/${supplier.slug}` : undefined
}
