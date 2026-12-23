import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'nesting-in-bpo',
  title: 'Nesting in BPO: What the Nesting Period Is, How Long It Lasts, and When Agents Should Exit',
  seoTitle: 'Nesting in BPO: Period, Glide Path and Exit Rules',
  description:
    'Nesting in BPO is the supervised stretch after classroom training when new agents take live calls. How long it lasts, weekly targets, exit rules and next steps.',
  datePublished: '2026-12-23',
  faqs: [
    {
      q: 'What is nesting in BPO?',
      a: 'Nesting is the supervised period between classroom training and full production. New agents handle real customer calls, chats or emails in a protected group, with lower targets and a trainer, subject matter expert or team leader close by to listen, review and coach. It ends when the agent can meet the process’s quality targets without that support.',
    },
    {
      q: 'How long is the nesting period in BPO?',
      a: 'Usually one to four weeks, depending on the process. Reliasourcing (November 2026) and TimeChamp (October 2026) both describe one to four weeks, and PITON-Global puts it at two to four. In a 2021 ProcedureFlow survey of contact center leaders, nesting lasted three to four weeks at 43% of centers and five to six weeks at over 20%. Regulated or multi-product processes run longer.',
    },
    {
      q: 'What are the exit criteria for nesting?',
      a: 'A good exit rule has a quality bar equal to the production QA target, a count and a window (for example, at or above the bar on four of the last five days), a list of critical errors that reset the count, and a handle time check inside the week’s allowance. Write it down and agree it with the client before the batch starts, so agents exit on evidence instead of on a date.',
    },
    {
      q: 'What happens if you fail nesting?',
      a: 'It depends on why. An agent who misses on one call type usually gets a targeted extension with practice on that call type. An agent with gaps across most items goes back to the classroom for the failing modules. An agent who makes a critical error, such as skipping identity verification, comes off live calls until it is fixed. The COPC CX Standard Release 8.0 requires that people who make frequent errors be disabled from transactions until the issue is addressed.',
    },
    {
      q: 'What happens after nesting in a call center?',
      a: 'The agent moves to the production floor and normal targets, but learning continues for months. In the 2021 ProcedureFlow survey, only 34.2% of contact centers said agents were confident and independent after training and nesting, and 42% said agents took two to four months to become fully proficient. Plan extra coaching for the first weeks after graduation.',
    },
    {
      q: 'Is there nesting in non-voice processes?',
      a: 'Yes. Chat and email processes nest too, with different controls: a supervisor approves replies before they are sent at first, then reviews a sample afterwards. Concurrency (how many chats at once) and tickets per hour play the role that handle time plays on calls. The exit is still a quality score on real customer contacts over several days.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 23, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'how-long', label: 'How long nesting lasts' },
  { id: 'glide-path', label: 'Targets, week by week' },
  { id: 'nesting-day', label: 'A nesting day' },
  { id: 'exit-rule', label: 'When agents exit' },
  { id: 'missed-exit', label: 'If an agent misses' },
  { id: 'after-nesting', label: 'After nesting' },
  { id: 'non-voice', label: 'Chat and email nesting' },
  { id: 'practice', label: 'Where practice fits' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 23, 2026.
export const SRC = {
  reliasourcing: 'https://reliasourcing.com/resources/news/working-life-101-nesting-in-bpo',
  timechamp: 'https://www.timechamp.io/blogs/nesting-period-in-bpo',
  piton: 'https://www.piton-global.com/blog/how-long-is-the-training-period-in-philippine-call-centers',
  zenia: 'https://zeniahr.com/hrms/industries/bpo-call-centres/training',
  procedureFlow:
    'https://www.callcentrehelper.com/images/resources/2021/procedureflow-state-of-the-contact-centre-training-report-whitepaper-210623.pdf',
  contactBabel: 'https://info.miarec.com/hubfs/US%20CC%20DMG%202026%20v1%20PLATINUM%20MIAREC.pdf',
  copc90: 'https://www.copc.com/onboarding-best-practices-reducing-attrition-in-the-first-90-days',
  copcR8: 'https://www.copc.com/copc-standards/r8-whats-new',
  icmi2006: 'https://www.icmi.com/files/library/si00016.pdf',
  expivia: 'https://www.expivia.com/podcast/management-to-agent-ratios',
  wfmLabs: 'https://wiki.wfmlabs.org/wiki/Agent_Onboarding_and_Nesting_Period_Management',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// Nesting length by source, in weeks (low, high). Survey rows use the most common band.
export const LENGTHS = [
  { source: 'ZeniaHR', note: 'Indian BPOs', low: 1, high: 3 },
  { source: 'ICMI survey, 2006', note: 'typical transition training', low: 1, high: 3 },
  { source: 'Reliasourcing, 2026', note: 'by account complexity', low: 1, high: 4 },
  { source: 'TimeChamp, 2026', note: 'typical', low: 1, high: 4 },
  { source: 'PITON-Global, 2026', note: 'Philippine centers', low: 2, high: 4 },
  { source: 'ProcedureFlow survey, 2021', note: 'most common band, 43% of centers', low: 3, high: 4 },
] as const
