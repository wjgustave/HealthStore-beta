import { Breadcrumb } from '@/components/nhsuk/Breadcrumb'

export type PageBreadcrumbItem = { label: string; href?: string }

const HOME_CRUMB: PageBreadcrumbItem = { label: 'Home', href: '/' }

/**
 * Product breadcrumb. Ancestors only: the current page is the last item and is
 * omitted. The official NHS breadcrumb then uses that parent as its back link.
 * The App Router shell already opens <main>, so this sits inside main.
 */
export function PageBreadcrumb({
  items,
  includeHome = true,
}: {
  items: PageBreadcrumbItem[]
  className?: string
  includeHome?: boolean
}) {
  if (items.length === 0 && !includeHome) return null

  const trail = includeHome ? [HOME_CRUMB, ...items] : items
  const ancestors = trail.slice(0, -1).filter((item) => item.href)
  if (ancestors.length === 0) return null

  return (
    <Breadcrumb items={ancestors.map((item) => ({ href: item.href as string, text: item.label }))} />
  )
}
