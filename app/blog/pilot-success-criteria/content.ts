import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'pilot-success-criteria',
  title: 'Pilot Success Criteria for an AI Roleplay Pilot: A 30-Day Plan, a Template With Examples, and a Go or No-Go Readout',
  seoTitle: 'Pilot Success Criteria: 30-Day AI Roleplay Pilot Template',
  description:
    'Pilot success criteria for an AI roleplay or sales training tool: a template with examples, a 30-day plan, a sizing calculator and a go or no-go readout.',
  datePublished: '2026-12-05',
  faqs: [
    {
      q: 'What are pilot success criteria?',
      a: 'They are the written, measurable conditions both sides agree before a pilot starts, which decide whether it turns into a purchase. Each criterion names a metric, a baseline, a target, a data source and an owner. Agree them with the person who signs the budget, not only with the team that will use the tool, and fix the decision date in advance.',
    },
    {
      q: 'What success criteria should an AI roleplay pilot use?',
      a: 'Six cover most training pilots: activation (the share of invited reps who finish a first session in week one), practice volume (sessions per rep per week), skill change (rubric score on the same scenario at the start and the end), realism (how your best reps rate the AI buyer), manager time (minutes a week spent reviewing), and a security and privacy gate that must pass. Set example thresholds before day one and do not move them after.',
    },
    {
      q: 'How long should an AI training pilot run?',
      a: 'Thirty days is enough to measure whether reps start, whether they keep practicing, and whether their practice scores improve on a fixed scenario. It is not enough to measure win rate, ramp time or revenue. If those matter to the decision, agree a longer measurement after the purchase rather than stretching the pilot.',
    },
    {
      q: 'How many people should be in a training pilot?',
      a: 'One real team, usually 10 to 15 reps and their manager, is enough. Include ordinary reps, not only volunteers and top performers, or the adoption numbers will not hold when you roll out. Keep the manager in the pilot, because their weekly review is what keeps practice going.',
    },
    {
      q: 'Why do AI pilots fail?',
      a: 'MIT NANDA’s July 2025 report found that 60% of organizations evaluated task-specific or enterprise AI tools, 20% reached a pilot and 5% reached production with a sustained effect. The authors blamed brittle workflows and poor fit with daily work. The figures are self-reported and preliminary. In training pilots the most common failure is simpler: reps stop practicing after the first week.',
    },
    {
      q: 'How much does an AI roleplay pilot cost?',
      a: 'It depends on the unit. As of December 2026, Tough Tongue AI offers 25 free minutes, and its Business plan is $299 a month for 15 seats and 2,990 minutes; it also sells credit packages for enterprise pilots. Fifteen reps doing two 10-minute sessions a week use about 1,300 minutes a month. Many other vendors quote pilot pricing on request.',
    },
  ],
}

export const meta = {
  category: 'Buying Guide',
  date: 'December 5, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why-pilots-stall', label: 'Why pilots stall' },
  { id: 'anatomy', label: 'Five parts of a criterion' },
  { id: 'template', label: 'Six criteria (template)' },
  { id: 'sizing', label: 'How big to make it' },
  { id: 'plan', label: 'The 30-day plan' },
  { id: 'readout', label: 'The go or no-go readout' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// Plan facts read from toughtongueai.com/pricing on December 5, 2026.
export const PLAN = { seats: 15, minutes: 2990, price: 299, extraPerMin: 0.1 }

// All opened December 5, 2026.
export const SRC = {
  mit: 'https://intelligengroup.com/MIT_State_of_AI_2025_Report.pdf',
  formable: 'https://www.formabledocs.com/blog/posts/how-to-define-pilot-success-criteria',
  offbook: 'https://www.offbook.pro/blog/pilot-success-criteria',
  doWhatMatter: 'https://dowhatmatter.com/guides/pilot-customer-success-criteria',
  boardmix: 'https://boardmix.com/knowledge/pilot-project',
  toppp: 'https://toppp.ai/blog/software-pilot-criteria',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
