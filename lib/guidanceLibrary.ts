/**
 * Structure of the "Guidance and resources" library.
 *
 * Single source for the side navigation, the first page, page titles and
 * breadcrumbs. Each group has a landing page.
 */

export const GUIDANCE_LIBRARY = { title: 'Guidance and resources', href: '/resources' } as const

export type GuidanceGroup = {
  /** The group's landing page. */
  slug: string
  title: string
  /** Shown under the group heading on the first page. */
  description: string
  pages: readonly { slug: string; title: string }[]
}

export const GUIDANCE_GROUPS = [
  {
    slug: 'about-digital-therapeutics',
    title: 'About digital therapeutics and NHS HealthStore',
    description:
      'Find out what NHS HealthStore is, how it works, why the NHS is using digital therapeutics and the evidence for them.',
    pages: [
      { slug: 'what-nhs-healthstore-is-and-how-it-works', title: 'What NHS HealthStore is and how it works' },
      { slug: 'why-the-nhs-is-using-digital-therapeutics', title: 'Why the NHS is using digital therapeutics' },
      { slug: 'evidence-that-digital-therapeutics-work', title: 'Evidence that digital therapeutics work' },
      {
        slug: 'self-management-remote-management-and-remote-monitoring',
        title: 'Self-management, remote management and remote monitoring',
      },
    ],
  },
  {
    slug: 'set-up-your-service',
    title: 'Set up digital therapeutics in your service',
    description:
      'See what to put in place before you start, including the pathway, governance and Ardens templates.',
    pages: [
      { slug: 'building-a-digital-therapeutic-into-a-pathway', title: 'Building a digital therapeutic into a pathway' },
      { slug: 'updating-ardens-templates', title: 'Updating Ardens templates' },
    ],
  },
  {
    slug: 'prescribe-to-a-patient',
    title: 'Prescribe a digital therapeutic to a patient',
    description:
      'Learn how to identify suitable patients, what to say when you introduce a digital therapeutic, and what happens after you prescribe it.',
    pages: [
      { slug: 'identifying-suitable-patients', title: 'Identifying suitable patients' },
      {
        slug: 'introducing-a-digital-therapeutic-to-a-patient',
        title: 'Introducing a digital therapeutic to a patient',
      },
      { slug: 'prescribing-and-what-happens-next', title: 'Prescribing and what happens next' },
    ],
  },
  {
    slug: 'help-patients-get-started',
    title: 'Help patients get started',
    description:
      'Get help supporting patients who are less confident with technology, or who do not have the NHS App or a smartphone.',
    pages: [
      {
        slug: 'overcoming-barriers-to-using-digital-therapeutics',
        title: 'Overcoming barriers to using digital therapeutics',
      },
      {
        slug: 'patients-without-the-nhs-app-or-a-smartphone',
        title: 'Patients without the NHS App or a smartphone',
      },
    ],
  },
  {
    slug: 'follow-up',
    title: 'Follow-up and long-term management',
    description:
      "Check who holds clinical responsibility and what to do if a patient's condition gets worse. You can also see what happens if a patient chooses not to use a digital therapeutic.",
    pages: [
      { slug: 'clinical-responsibility-and-escalation', title: 'Clinical responsibility and escalation' },
      {
        slug: 'if-a-patient-chooses-not-to-use-a-digital-therapeutic',
        title: 'If a patient chooses not to use a digital therapeutic',
      },
    ],
  },
  {
    slug: 'nhs-case-studies',
    title: 'Case studies',
    description:
      'Read how Roxton Practice, Airedale NHS Foundation Trust and Cornwall and Scilly Integrated Care Board put digital therapeutics into practice.',
    pages: [{ slug: 'case-studies-and-best-practice', title: 'Case studies and best practice' }],
  },
] as const satisfies readonly GuidanceGroup[]

type Group = (typeof GUIDANCE_GROUPS)[number]

/** Every page below the first page: the group landing pages and the pages in each group. */
export type GuidanceSlug = Group['slug'] | Group['pages'][number]['slug']

export function guidanceHref(slug: GuidanceSlug): string {
  return `${GUIDANCE_LIBRARY.href}/${slug}`
}

/** The group a page belongs to. A landing page belongs to its own group. */
export function guidanceGroup(slug: GuidanceSlug): Group {
  const group = GUIDANCE_GROUPS.find(g => g.slug === slug || g.pages.some(page => page.slug === slug))
  if (!group) throw new Error(`Unknown guidance page: ${slug}`)
  return group
}

export function guidanceTitle(slug: GuidanceSlug): string {
  for (const group of GUIDANCE_GROUPS) {
    if (group.slug === slug) return group.title
    for (const page of group.pages) if (page.slug === slug) return page.title
  }
  throw new Error(`Unknown guidance page: ${slug}`)
}

export function guidanceMetadata(slug?: GuidanceSlug): { title: string } {
  return { title: `${slug ? guidanceTitle(slug) : GUIDANCE_LIBRARY.title} – NHS HealthStore` }
}
