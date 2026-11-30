/**
 * Writes docs/supplier-portal-information-points.xlsx from the supplier portal
 * question definitions. Run with: npx tsx scripts/export-supplier-portal-inputs.ts
 */

import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { COMPANY_SECTIONS, COMPANY_TASK } from '@/lib/supplierCompany'
import {
  SECTIONS,
  optionFollowUp,
  type AnswerCondition,
  type OnboardingQuestion,
  type OnboardingTask,
  type QuestionOption,
} from '@/lib/supplierOnboarding'
import { pdpSectionTitle } from '@/lib/pdpSections'
import {
  PATHWAY_CHANGES,
  PRODUCT_PAGE_SECTIONS,
  PUBLICATION_TYPES,
  SITE_STATUSES,
  withName,
  type PageRow,
} from '@/lib/supplierProductPage'
import { SUPPLIER_PAGE_FIELDS } from '@/lib/supplierPortal'

const OUT = join(process.cwd(), 'docs/supplier-portal-information-points.xlsx')

type SheetRow = string[]

const INPUT_HEADERS = [
  '#',
  'Area',
  'Where in the portal',
  'Section',
  'Task or chapter',
  'Code',
  'Question',
  'Information point',
  'Input type',
  'Required',
  'When it is asked',
  'Answer options',
  'Help text',
  'Notes',
  'Field id',
]

const GUIDE_HEADERS = [
  '#',
  'Area',
  'Where in the portal',
  'Section',
  'Task or chapter',
  'Code',
  'Page heading',
  'Kind of page',
  'When it is shown',
  'What the page says',
]

const inputs: SheetRow[] = []
const guides: SheetRow[] = []

function pushInput(row: Omit<Record<(typeof INPUT_HEADERS)[number], string>, '#'>) {
  inputs.push(INPUT_HEADERS.map((header) => (header === '#' ? String(inputs.length + 1) : row[header] ?? '')))
}

function pushGuide(row: Omit<Record<(typeof GUIDE_HEADERS)[number], string>, '#'>) {
  guides.push(GUIDE_HEADERS.map((header) => (header === '#' ? String(guides.length + 1) : row[header] ?? '')))
}

function clean(text: string | undefined): string {
  return (text ?? '').replace(/\r\n/g, '\n').replace(/[ \t]+\n/g, '\n').trim()
}

function joinParts(parts: Array<string | undefined>): string {
  return parts.map((part) => clean(part)).filter(Boolean).join('\n\n')
}

function joinOr(labels: string[]): string {
  if (labels.length <= 1) return labels[0] ?? ''
  if (labels.length === 2) return `${labels[0]} or ${labels[1]}`
  return `${labels.slice(0, -1).join(', ')}, or ${labels[labels.length - 1]}`
}

function questionRef(task: OnboardingTask, questionId: string): { question?: OnboardingQuestion; ref: string } {
  const question = task.questions.find((item) => item.id === questionId)
  if (!question) return { ref: questionId }
  return { question, ref: question.code ? `${question.code} (${question.label})` : `"${question.label}"` }
}

function optionLabel(question: OnboardingQuestion | undefined, value: string): string {
  if (!question || (question.type !== 'radios' && question.type !== 'checkboxes')) return value
  return question.options.find((option) => option.value === value)?.label ?? value
}

function describeCondition(condition: AnswerCondition, task: OnboardingTask): string {
  if ('anyOf' in condition) {
    return condition.anyOf.map((item) => describeCondition(item, task)).join(' OR ')
  }
  const { question, ref } = questionRef(task, condition.questionId)
  if (condition.in?.length) {
    const labels = condition.in.map((value) => optionLabel(question, value))
    const verb = question?.type === 'checkboxes' ? 'includes' : 'is'
    return `${ref} ${verb} ${joinOr(labels)}`
  }
  if (condition.notIn?.length) {
    const labels = condition.notIn.map((value) => optionLabel(question, value))
    return `${ref} is not ${joinOr(labels)}`
  }
  return ref
}

function whenAsked(question: OnboardingQuestion, task: OnboardingTask): string {
  if (!question.showIf) return 'Always asked in this task'
  const conditions = Array.isArray(question.showIf) ? question.showIf : [question.showIf]
  const described = conditions.map((condition) => describeCondition(condition, task))
  return described.length === 1
    ? `Only when ${described[0]}`
    : `Only when all of these are true: ${described.join('; and ')}`
}

function optionLines(options: QuestionOption[]): string {
  return options
    .filter((option) => !option.hidden)
    .map((option) => {
      const extras = [
        option.hint,
        option.dividerBefore ? "shown after an 'or' divider" : '',
        option.exclusive ? 'selecting this clears the other options' : '',
        option.followUp ? `reveals "${option.followUp.label}"` : option.value === 'other' ? 'reveals "Give details"' : '',
      ].filter(Boolean)
      return extras.length ? `${option.label} — ${extras.join('; ')}` : option.label
    })
    .join('\n')
}

function linkLines(
  link: { text: string; href: string } | { text: string; href: string }[] | undefined,
): string {
  if (!link) return ''
  const links = Array.isArray(link) ? link : [link]
  return links.map((item) => `${item.text}: ${item.href}`).join('\n')
}

function helpFor(question: OnboardingQuestion): string {
  const details = (question.details ?? [])
    .map((detail) => joinParts([`${detail.summary}`, detail.text, linkLines(detail.link) ? `Links:\n${linkLines(detail.link)}` : '']))
    .join('\n\n')
  const documents =
    question.type === 'upload' || question.type === 'multi-upload'
      ? (question.documents ?? []).join('\n')
      : ''
  const footnote = question.type === 'upload' ? question.footnote : ''
  return joinParts([
    question.hint,
    question.fieldHint,
    question.inset ? `Inset text: ${question.inset}` : '',
    details ? `Further detail on the page:\n${details}` : '',
    documents,
    footnote,
    linkLines(question.hintLink) ? `Links in the help text:\n${linkLines(question.hintLink)}` : '',
  ])
}

function notesFor(question: OnboardingQuestion, extra: string[] = []): string {
  const notes = [...extra]
  if (question.pageTitle && question.pageTitle !== question.label) notes.push(`Page heading: ${question.pageTitle}`)
  if (question.summaryLabel) notes.push(`Shown on check your answers as: ${question.summaryLabel}`)
  if (question.type === 'textarea' || question.type === 'country-details') notes.push('500 character limit')
  if (question.type === 'date' && question.mustBeFuture) notes.push('The date must be in the future')
  if (question.type === 'date') notes.push('Entered as three boxes: day, month and year')
  if (question.type === 'upload' && question.multiple) notes.push('More than one file can be uploaded')
  if (question.type === 'countries') notes.push('You can add another country. The United Kingdom is not in the list.')
  if (question.type === 'country-details') {
    notes.push('One text box for each country named on the previous question. The country name is the label of each box.')
  }
  if (/XMB|XXMB/.test(question.hint ?? '') || (question.type === 'upload' && (question.documents ?? []).some((item) => /XMB|XXMB/.test(item)))) {
    notes.push('The file-size limits in the help text are still placeholders (XMB and XXMB).')
  }
  if (question.id === 'b2-description') {
    notes.push(
      'Once a product name and intended use are known, this is asked as: Describe what {product name} is designed to do and how it is expected to be used for {intended use}?',
    )
  } else if (/\b(your product|the product)\b/i.test(`${question.label} ${question.hint ?? ''} ${question.pageTitle ?? ''}`)) {
    notes.push('Once the product name is known, "your product" and "the product" are replaced with that name.')
  }
  return notes.join('\n')
}

function inputTypeFor(question: OnboardingQuestion, fieldType?: string): string {
  if (question.type === 'text' && question.suffix === '%') return 'Percentage'
  const kind = fieldType ?? (question.type === 'text' ? question.inputType : undefined)
  switch (question.type) {
    case 'text':
      return textKind(kind)
    case 'textarea':
      return 'Long text'
    case 'radios':
      return 'Single choice'
    case 'checkboxes':
      return 'Tick all that apply'
    case 'date':
      return 'Date (day, month and year)'
    case 'upload':
      return question.multiple ? 'File upload (one or more files)' : 'File upload'
    case 'countries':
      return 'Country name (add another)'
    case 'country-details':
      return 'Long text for each country'
    case 'fields':
      return textKind(fieldType)
    default:
      return question.type
  }
}

function textKind(kind: string | undefined): string {
  if (kind === 'url') return 'Web address'
  if (kind === 'email') return 'Email address'
  if (kind === 'tel') return 'Phone number'
  return 'Short text'
}

function requiredLabel(question: OnboardingQuestion, shownConditionally: boolean, optional = false): string {
  if (optional || question.optional) return shownConditionally ? 'Optional when this question is shown' : 'Optional'
  return shownConditionally ? 'Required when this question is shown' : 'Required'
}

function addQuestionRows(
  question: OnboardingQuestion,
  task: OnboardingTask,
  context: { area: string; where: string; section: string; task: string },
) {
  if (question.type === 'info' || question.type === 'blocked') {
    pushGuide({
      Area: context.area,
      'Where in the portal': context.where,
      Section: context.section,
      'Task or chapter': context.task,
      Code: question.code ?? '',
      'Page heading': question.label,
      'Kind of page':
        question.type === 'info'
          ? 'Guidance page. Continue moves on. Nothing is saved from this page.'
          : 'Stop page. There is no continue button. The supplier must change an earlier answer before the task can be completed.',
      'When it is shown': whenAsked(question, task),
      'What the page says': helpFor(question),
    })
    return
  }

  const when = whenAsked(question, task)
  const conditional = Boolean(question.showIf)
  const base = {
    Area: context.area,
    'Where in the portal': context.where,
    Section: context.section,
    'Task or chapter': context.task,
    Code: question.code ?? '',
    Question: question.label,
    'When it is asked': when,
    'Help text': helpFor(question),
  }

  if (question.type === 'fields') {
    for (const field of question.fields) {
      pushInput({
        ...base,
        'Information point': field.label,
        'Input type': inputTypeFor(question, field.inputType),
        Required: requiredLabel(question, conditional, field.optional),
        'Answer options': '',
        Notes: notesFor(question, field.optional ? ['This part of the question can be left blank.'] : []),
        'Field id': `${question.id}__${field.key}`,
      })
    }
    return
  }

  pushInput({
    ...base,
    'Information point': question.label,
    'Input type': inputTypeFor(question),
    Required: requiredLabel(question, conditional),
    'Answer options': question.type === 'radios' || question.type === 'checkboxes' ? optionLines(question.options) : '',
    Notes: notesFor(question),
    'Field id': question.id,
  })

  if (question.type === 'radios' || question.type === 'checkboxes') {
    for (const option of question.options) {
      const followUp = optionFollowUp(question, option.value)
      if (!followUp || option.hidden) continue
      const optionWhen = conditional
        ? `${when}, and the selected answer is "${option.label}"`
        : `Only when the selected answer is "${option.label}"`
      pushInput({
        ...base,
        'Information point': followUp.label,
        'Input type': textKind(followUp.inputType),
        Required: `Required when you select "${option.label}"`,
        'When it is asked': optionWhen,
        'Answer options': '',
        'Help text': joinParts([followUp.hint, helpFor(question)]),
        Notes: notesFor(question, ['This box is on the same page as the choice above.']),
        'Field id': `${question.id}__other-details`,
      })
    }
  }

  if (question.type === 'upload' && !question.noReference) {
    pushInput({
      ...base,
      'Information point': 'Required reference name',
      'Input type': 'Short text',
      Required: requiredLabel(question, conditional),
      'Answer options': '',
      'Help text': 'Label the document with your company name, the question number and the date of submission.',
      Notes: notesFor(question, ['Asked on the same page as the file upload.']),
      'Field id': `${question.id}__reference`,
    })
  }
}

pushInput({
  Area: 'Sign in',
  'Where in the portal': 'Sign in (/supplier-portal/sign-in)',
  Section: 'Sign in',
  'Task or chapter': 'Sign in to the Supplier portal',
  Code: '',
  Question: 'Email address',
  'Information point': 'Email address',
  'Input type': 'Email address',
  Required: 'Required',
  'When it is asked': 'Whenever someone opens the supplier portal while signed out',
  'Answer options': '',
  'Help text': 'Use the email address and password the NHS HealthStore team sent you.',
  Notes: 'This prototype accepts any email address and password, as long as both are filled in.',
  'Field id': 'email',
})

pushInput({
  Area: 'Sign in',
  'Where in the portal': 'Sign in (/supplier-portal/sign-in)',
  Section: 'Sign in',
  'Task or chapter': 'Sign in to the Supplier portal',
  Code: '',
  Question: 'Password',
  'Information point': 'Password',
  'Input type': 'Password',
  Required: 'Required',
  'When it is asked': 'Whenever someone opens the supplier portal while signed out',
  'Answer options': '',
  'Help text': 'Use the email address and password the NHS HealthStore team sent you.',
  Notes: 'This prototype accepts any email address and password, as long as both are filled in.',
  'Field id': 'password',
})

const COMPANY_WHERE = 'Company information (/supplier-portal/company)'
for (const section of COMPANY_SECTIONS) {
  for (const questionId of section.questionIds) {
    const question = COMPANY_TASK.questions.find((item) => item.id === questionId)
    if (!question) throw new Error(`Missing company question ${questionId}`)
    addQuestionRows(question, COMPANY_TASK, {
      area: 'Company information',
      where: COMPANY_WHERE,
      section: 'Company information',
      task: section.title,
    })
  }
}

const PRODUCT_WHERE =
  'Product onboarding (/supplier-portal/products/onboard) and Manage products (/supplier-portal/products/manage). Both use this questionnaire.'

for (const section of SECTIONS) {
  for (const task of section.tasks) {
    for (const question of task.questions) {
      addQuestionRows(question, task, {
        area: 'Product questionnaire',
        where: PRODUCT_WHERE,
        section: section.title,
        task: task.code ? `${task.code} ${task.title}` : task.title,
      })
    }
  }
}

const PRODUCT_NAME = '{product name}'

/** Help text from the product page editor. Kept in step with ProductPageSectionEditor. */
const PAGE_HINTS: Record<string, string> = {
  problem:
    'Describe the problem in the NHS that {name} helps with: who it affects, how often, and what happens to patients and services today. Commissioners read this first, so use plain English and give numbers where you can.',
  how_bullets: 'Add one point for each thing {name} does. Keep each point to one sentence.',
  pathway_current: 'Add each step of the pathway as it is today, in order. For example, "GP referral".',
  pathway_future:
    'Add each step of the pathway when {name} is in use, in order. Say whether each step is unchanged, changed or new compared with the current pathway.',
  publications:
    'Add published studies and evaluations we do not already hold. Commissioners will see them in Peer and patient experience.',
  impl_human_wrapper:
    'Explain who does what around {name}. Include which clinicians review data or alerts, how often, who patients contact, what happens out of hours, and what the supplier does compared with the local team.',
  impl_workforce:
    'List what a site needs to provide. Include staff roles and time (for example, WTE and banding), equipment or devices, clinical oversight, and any local IT or integration work.',
  impl_timescale:
    'Describe how long it usually takes to go live and what happens in each phase. For example, information governance, training, pilot and full roll-out, with the number of weeks for each.',
  prerequisites:
    'We have added prerequisites from your product information. Remove any that do not apply and add anything else a site must have in place before going live.',
  support_owner: 'The role at the site that should own the service. For example, "community respiratory service lead".',
  support_steps: 'Add each stage of your onboarding support, in order.',
  support_ongoing: 'What support you give once the service is live. For example, "Monthly account review".',
  support_note: 'Optional. Anything else commissioners should know about your support.',
  nhs_sites: 'Add NHS sites using {name} that we do not already hold.',
  case_studies: 'Add case studies and local evaluations that we do not already hold.',
  demo_url: 'A link to a video or interactive demo of {name}. Must start with https://',
  documentation_url: 'A link to product or implementation documentation. Must start with https://',
}

const WHAT_TO_INCLUDE: Record<string, string[]> = {
  impl_human_wrapper: [
    'the clinical roles that review alerts or data, and how often',
    'how patients are contacted and by whom',
    'how escalations work, including out of hours',
    'what the supplier provides and what the local team provides',
  ],
  impl_workforce: [
    'staff roles, banding and time needed (for example, 0.5 WTE band 6 nurse per 250 patients)',
    'clinical leadership and governance',
    'equipment, devices or connectivity patients need',
    'local IT, integration or information governance work',
  ],
  impl_timescale: [
    'the total time from contract to go-live',
    'each phase and how long it takes',
    'when patients start using the product',
    'what can delay go-live',
  ],
}

const SECTION_INTRO: Record<string, string> = {
  'how-it-helps':
    'Explain what {name} does, then build the treatment pathway. We draw the pathway diagram and write the text version for you.',
  implementation:
    'Tell commissioners what it takes to run {name} at their site. These answers appear under "Clinical and human wrapper", "What you need locally" and "Timeline to go-live".',
}

const PAGE_WHERE = 'Published pages, product page (/supplier-portal/published/products/{product})'

type PagePoint = {
  point: string
  type: string
  required: string
  options?: string
  help?: string
  notes?: string
  id: string
}

function pagePoints(row: PageRow): PagePoint[] {
  const label = withName(row.label, PRODUCT_NAME)
  if (row.kind === 'text') {
    return [{ point: label, type: 'Long text', required: 'Optional', id: row.key }]
  }
  if (row.kind === 'url') {
    return [
      {
        point: label,
        type: 'Web address',
        required: 'Optional. If you enter one, it must start with https://',
        id: row.key,
      },
    ]
  }
  if (row.kind === 'bullets') {
    return [
      {
        point: label,
        type: 'Short text (add another)',
        required: 'Optional. Add as many as you need, or none.',
        notes: row.key === 'support_steps' ? 'You can reorder the steps.' : 'You can add another and remove any.',
        id: row.key,
      },
    ]
  }
  if (row.kind === 'steps') {
    const points: PagePoint[] = [
      {
        point: 'What happens at this step',
        type: 'Short text (add another)',
        required: 'Optional. Add as many steps as you need, or none.',
        notes: 'You can reorder the steps.',
        id: `${row.key}-label`,
      },
    ]
    if (row.key === 'pathway_future') {
      points.push({
        point: 'How does this step compare with the current pathway?',
        type: 'Single choice',
        required: 'Asked for each step you add. Defaults to Unchanged.',
        options: PATHWAY_CHANGES.map((item) => item.label).join('\n'),
        id: `${row.key}-change`,
      })
    }
    return points
  }
  if (row.kind === 'publications') {
    return [
      {
        point: 'Type',
        type: 'Single choice',
        required: 'Required for each publication you add',
        options: PUBLICATION_TYPES.map((item) => item.label).join('\n'),
        id: `${row.key}-type`,
      },
      { point: 'Title', type: 'Short text', required: 'Required for each publication you add', id: `${row.key}-title` },
      {
        point: 'Where the research or study took place',
        type: 'Short text',
        required: 'Required for each publication you add',
        help: 'For example, the NHS trusts, universities or countries involved',
        id: `${row.key}-setting`,
      },
      {
        point: 'Summary of the outcome',
        type: 'Long text',
        required: 'Required for each publication you add',
        help: 'The main results, with numbers where you can. For example, the change in admissions and the number of patients.',
        id: `${row.key}-outcome`,
      },
      {
        point: 'Link to the publication (optional)',
        type: 'Web address',
        required: 'Optional for each publication you add. If you enter one, it must start with https://',
        id: `${row.key}-url`,
      },
    ]
  }
  if (row.kind === 'case-studies') {
    return [
      { point: 'Title', type: 'Short text', required: 'Required for each case study you add', id: `${row.key}-title` },
      {
        point: 'Where it took place',
        type: 'Short text',
        required: 'Required for each case study you add',
        help: 'For example, the NHS trust or ICB',
        id: `${row.key}-setting`,
      },
      {
        point: 'Number of patients (optional)',
        type: 'Number',
        required: 'Optional for each case study you add',
        id: `${row.key}-sample_size`,
      },
      {
        point: 'Outcome',
        type: 'Long text',
        required: 'Required for each case study you add',
        help: 'What changed for patients or services, with numbers where you can',
        id: `${row.key}-outcome`,
      },
      {
        point: 'Source (optional)',
        type: 'Short text',
        required: 'Optional for each case study you add',
        help: 'For example, the report title, organisation and year',
        id: `${row.key}-source`,
      },
    ]
  }
  return [
    {
      point: 'Organisation',
      type: 'Short text',
      required: 'Required for each site you add',
      help: 'For example, Leeds Community Healthcare NHS Trust',
      id: `${row.key}-site`,
    },
    { point: 'ICB (optional)', type: 'Short text', required: 'Optional for each site you add', id: `${row.key}-icb` },
    {
      point: 'Service or care setting (optional)',
      type: 'Short text',
      required: 'Optional for each site you add',
      help: 'For example, community respiratory service',
      id: `${row.key}-care_setting`,
    },
    {
      point: 'Status',
      type: 'Single choice',
      required: 'Required for each site you add',
      options: SITE_STATUSES.map((item) => item.label).join('\n'),
      id: `${row.key}-status`,
    },
  ]
}

for (const section of PRODUCT_PAGE_SECTIONS) {
  const sectionTitle = section.title(PRODUCT_NAME)
  const intro = SECTION_INTRO[section.id]
  section.rows.forEach((row, index) => {
    const question = withName(row.label, PRODUCT_NAME)
    const include = WHAT_TO_INCLUDE[row.key]
    const held =
      row.kind === 'publications' || row.kind === 'case-studies' || row.kind === 'sites'
        ? 'Items the HealthStore already holds are shown on the page and are not edited here.'
        : ''
    const sharedHelp = joinParts([
      index === 0 && intro ? withName(intro, PRODUCT_NAME) : '',
      PAGE_HINTS[row.key] ? withName(PAGE_HINTS[row.key], PRODUCT_NAME) : '',
      include ? `What to include:\n${include.map((item) => `• ${item}`).join('\n')}` : '',
    ])
    for (const point of pagePoints(row)) {
      pushInput({
        Area: 'Published product page',
        'Where in the portal': PAGE_WHERE,
        Section: sectionTitle,
        'Task or chapter': section.subsection ? `${sectionTitle} (part of the page above)` : sectionTitle,
        Code: '',
        Question: question,
        'Information point': point.point,
        'Input type': point.type,
        Required: point.required,
        'When it is asked': 'Always on this section. Saving keeps a draft. The page is not published until it is submitted from the product page.',
        'Answer options': point.options ?? '',
        'Help text': joinParts([sharedHelp, point.help]),
        Notes: joinParts([
          point.notes,
          held,
          'Saving this section does not publish it. {product name} is replaced with the product name on the page.',
        ]),
        'Field id': point.id,
      })
    }
  })
}

for (const field of SUPPLIER_PAGE_FIELDS) {
  pushInput({
    Area: 'Published supplier page',
    'Where in the portal': 'Published pages, supplier page (/supplier-portal/published/supplier)',
    Section: 'Your content',
    'Task or chapter': 'Supplier page',
    Code: '',
    Question: field.label,
    'Information point': field.label,
    'Input type': field.type === 'textarea' ? 'Long text' : field.id === 'enquiries_email' ? 'Email address' : field.id === 'website' ? 'Web address' : 'Short text',
    Required: 'Required',
    'When it is asked': 'Always on the supplier page. Submitting publishes the page.',
    'Answer options': '',
    'Help text': field.hint ?? '',
    Notes: 'Company details that come from company information are shown on this page as read-only and are not edited here.',
    'Field id': field.id,
  })
}

const conditionalCount = inputs.filter((row) => row[10].startsWith('Only when') || row[9].startsWith('Required when you select')).length

const about: SheetRow[] = [
  ['Supplier portal — every information point', ''],
  ['', ''],
  ['What this is', 'Every question or other piece of information a supplier is asked to enter in the supplier portal, taken from the form definitions in the codebase.'],
  ['Generated from', 'lib/supplierCompany.ts, lib/supplierOnboarding.ts, lib/supplierProductPage.ts, lib/supplierPortal.ts, and the product page and sign-in screens.'],
  ['Information points', String(inputs.length)],
  ['Points that only appear for some answers', 'See the "When it is asked" column. Conditional questions, and the extra box that opens when an option such as Other is selected, are included.'],
  ['Guidance and stop pages', String(guides.length) + ' pages are listed on the next sheet. They are shown in the journey but they do not ask for an answer.'],
  ['', ''],
  ['How the sheets are organised', ''],
  ['Information points', 'One row per thing the supplier types, chooses, or uploads. A question with several boxes, such as an address, has one row per box.'],
  ['Guidance and stop pages', 'Pages in the product questionnaire that explain something or stop the supplier until they change an earlier answer.'],
  ['', ''],
  ['Column', 'What it means'],
  ['Area', 'Sign in, Company information, Product questionnaire, Published product page, or Published supplier page.'],
  ['Where in the portal', 'The part of the portal, with its address. The product questionnaire is asked both when onboarding a product and when managing a product that is already onboarded.'],
  ['Section', 'The group of questions on the task list or published page.'],
  ['Task or chapter', 'The task, company chapter, or published-page section the question belongs to.'],
  ['Code', 'The questionnaire reference, such as A1 or C1.2.3, where the form has one. Some questions share a code because they are parts of the same numbered question.'],
  ['Question', 'The question on the page.'],
  ['Information point', 'The specific box, choice, or file. This matches the question when the page asks for only one thing.'],
  ['Input type', 'How it is answered, such as short text, single choice, date, or file upload.'],
  ['Required', 'Whether an answer is needed. Some answers are required only when that question is on the route, or only when a particular option is selected.'],
  ['When it is asked', 'Always, or the earlier answers that make this question appear.'],
  ['Answer options', 'The choices, one per line. Notes after a dash are hints or behaviour on that choice.'],
  ['Help text', 'Hint text, examples, inset text, and the extra detail the page can expand.'],
  ['Notes', 'Page heading when it differs from the question, character limits, and other behaviour.'],
  ['Field id', 'The id used in the form definitions, so a row can be traced back to the source.'],
  ['', ''],
  ['Wording that changes', 'After the product name (A2) is answered, later product questions replace "your product" and "the product" with that name. The value proposition description also names the intended use. The spreadsheet shows the wording before a name has been given. {product name} on the published product page works the same way.'],
  ['Check your answers', 'Each chapter, the product questionnaire, and each published page ends with a check-your-answers page. That page shows the answers already given and does not ask for new ones. Confirm and submit applies them.'],
  ['Declaration', 'Before a product onboarding form is submitted, the page states that under UK MDR manufacturers are solely liable for clinical, efficacy and regulatory claims, and that answers are objective, evidence-based and aligned with NHS clinical guidelines. There is no separate tick box.'],
  ['', ''],
  ['Not included, because nothing is asked', ''],
  ['Dashboard', 'Links and a work queue. No questions.'],
  ['Account management', 'Placeholder page. No questions yet.'],
  ['Contact', 'Placeholder page. No questions yet.'],
  ['Statuses', 'A reference table of status names and colours. No questions.'],
  ['Clear data', 'A confirmation that signing out will remove portal edits saved in the browser. No information is collected.'],
  ['', ''],
  ['Conditional count note', `${conditionalCount} rows are either shown only after an earlier answer, or are the extra box that opens beside a selected option.`],
]

function xml(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function columnName(index: number): string {
  let name = ''
  let n = index
  while (n > 0) {
    const remainder = (n - 1) % 26
    name = String.fromCharCode(65 + remainder) + name
    n = Math.floor((n - 1) / 26)
  }
  return name
}

function sheetXml(rows: SheetRow[], widths: number[], header = true): string {
  const cols = widths.map((width, index) => `<col min="${index + 1}" max="${index + 1}" width="${width}" customWidth="1"/>`).join('')
  const lastColumn = columnName(widths.length)
  const body = rows
    .map((row, rowIndex) => {
      const cells = row
        .map((value, columnIndex) => {
          const ref = `${columnName(columnIndex + 1)}${rowIndex + 1}`
          const style = header && rowIndex === 0 ? ' s="1"' : ' s="2"'
          return `<c r="${ref}" t="inlineStr"${style}><is><t xml:space="preserve">${xml(value)}</t></is></c>`
        })
        .join('')
      return `<row r="${rowIndex + 1}">${cells}</row>`
    })
    .join('')
  const filter = header ? `<autoFilter ref="A1:${lastColumn}${rows.length}"/>` : ''
  const freeze = header
    ? `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>`
    : `<sheetViews><sheetView workbookViewId="0"/></sheetViews>`
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
${freeze}
<cols>${cols}</cols>
<sheetData>${body}</sheetData>
${filter}
</worksheet>`
}

const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="3">
    <font><sz val="11"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="16"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF005EB8"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border/>
    <border><bottom style="thin"><color rgb="FFE8EDEE"/></bottom></border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="3">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>
  </cellXfs>
</styleSheet>`

const inputWidths = [6, 28, 42, 36, 32, 12, 55, 48, 32, 42, 55, 42, 55, 42, 36]
const guideWidths = [6, 28, 42, 28, 32, 12, 55, 42, 55, 70]
const aboutWidths = [36, 120]

const dir = mkdtempSync(join(tmpdir(), 'supplier-inputs-'))
mkdirSync(join(dir, '_rels'))
mkdirSync(join(dir, 'xl/_rels'), { recursive: true })
mkdirSync(join(dir, 'xl/worksheets'), { recursive: true })

writeFileSync(
  join(dir, '[Content_Types].xml'),
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`,
)
writeFileSync(
  join(dir, '_rels/.rels'),
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,
)
writeFileSync(
  join(dir, 'xl/workbook.xml'),
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Information points" sheetId="1" r:id="rId1"/>
    <sheet name="Guidance and stop pages" sheetId="2" r:id="rId2"/>
    <sheet name="About" sheetId="3" r:id="rId3"/>
  </sheets>
</workbook>`,
)
writeFileSync(
  join(dir, 'xl/_rels/workbook.xml.rels'),
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`,
)
writeFileSync(join(dir, 'xl/styles.xml'), styles)
writeFileSync(join(dir, 'xl/worksheets/sheet1.xml'), sheetXml([INPUT_HEADERS, ...inputs], inputWidths))
writeFileSync(join(dir, 'xl/worksheets/sheet2.xml'), sheetXml([GUIDE_HEADERS, ...guides], guideWidths))
writeFileSync(join(dir, 'xl/worksheets/sheet3.xml'), sheetXml(about, aboutWidths, false))

rmSync(OUT, { force: true })
execFileSync('zip', ['-qr', '-X', OUT, '.'], { cwd: dir })
rmSync(dir, { recursive: true, force: true })

const byArea = new Map<string, number>()
for (const row of inputs) byArea.set(row[1], (byArea.get(row[1]) ?? 0) + 1)
console.log(`Wrote ${OUT}`)
console.log(`Information points: ${inputs.length}`)
for (const [area, count] of byArea) console.log(`  ${area}: ${count}`)
console.log(`Guidance and stop pages: ${guides.length}`)
