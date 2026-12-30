import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'recruiter-intake-meeting',
  title: 'Recruiter Intake Meeting: The Questions, a One-Page Form, and What to Ask When the Hiring Manager Is Vague',
  seoTitle: 'Recruiter Intake Meeting: Questions, Form, Follow-Ups',
  description:
    'A recruiter intake meeting in 45 minutes: the questions to ask the hiring manager, the follow-up for each vague answer, a one-page form and the feedback deal.',
  datePublished: '2026-12-30',
  faqs: [
    {
      q: 'What is a recruiter intake meeting?',
      a: 'A recruiter intake meeting is the 30 to 60 minute conversation between a recruiter and a hiring manager before a search starts. They agree why the role is open, what the hire must deliver in the first 90 days, the must-haves, the approved pay range, the interview loop and how fast the manager will give feedback. It should end with a one-page written form both people have read back.',
    },
    {
      q: 'What questions should a recruiter ask a hiring manager in an intake meeting?',
      a: 'Ask for events, numbers and names rather than adjectives. Useful questions: what went wrong in the last month that this hire would have prevented; what number would tell you the role is working by day 90; what could your best person in this job do on day one that others could not; would you reject an otherwise strong candidate without this; who can approve pay above the top of the range; who interviews and who decides; and when will I have a yes or no on the first profiles.',
    },
    {
      q: 'How long should an intake meeting be?',
      a: 'Plan 45 minutes. Published guides range from a 30 to 45 minute kickoff (TapTalent, November 2026) and a 40-minute agenda (Treegarden, October 2026) to 30 to 60 minutes (Dover, November 2026). Under 30 minutes, the pay range and the feedback turnaround usually get skipped. Over an hour, the meeting has turned into writing the job ad.',
    },
    {
      q: 'What should a recruiter intake form include?',
      a: 'Seven fields: why the role is open now, two or three outcomes for the first 90 days, no more than three must-haves with the screen question for each, things the hire can learn on the job, the approved pay range and who can go above it, the interview loop with a named decision maker, and the feedback deal with a date for the first calibration. Keep it to one page so the manager will actually read it back.',
    },
    {
      q: 'What do you do when a hiring manager says “I’ll know it when I see it”?',
      a: 'Take it literally and show them something. Agree to send three real profiles within two business days, and ask for a yes or no with one reason for each. The reasons are the requirements the manager could not put into words. Write them on the intake form and send the updated form back the same day.',
    },
    {
      q: 'How fast should a hiring manager give feedback on candidates?',
      a: 'Agree a number in the intake meeting rather than hoping. Two business days per round is a common standard. The cost adds up: at five calendar days a round and four rounds per hire, a search spends 20 days just waiting, against a median time to fill of 44 days for nonexecutive roles in SHRM’s 2025 recruiting benchmarks.',
    },
  ],
}

export const meta = {
  category: 'Skills Guide',
  date: 'December 30, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why-it-matters', label: 'Why intake decides the search' },
  { id: 'agenda', label: 'A 45-minute agenda' },
  { id: 'questions', label: 'Questions and follow-ups' },
  { id: 'must-haves', label: 'From wish list to must-haves' },
  { id: 'feedback-deal', label: 'The feedback deal' },
  { id: 'form', label: 'The one-page form' },
  { id: 'calibration', label: 'After the meeting' },
  { id: 'practice', label: 'Practicing intake' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 30, 2026.
export const SRC = {
  dover: 'https://www.dover.com/hiring-guides/how-to-run-an-intake-meeting',
  treegarden: 'https://treegarden.io/blog/hiring-manager-intake-meeting-template',
  taptalent: 'https://taptalent.ai/hr-forms-templates/hiring-manager-intake-form',
  keepable: 'https://keepable.com/templates/hiring-operations/hiring-manager-intake-form',
  workable: 'https://resources.workable.com/hiring-manager-intake-meeting-questions',
  shrmTips: 'https://www.shrm.org/topics-tools/news/talent-acquisition/recruiting-101-5-tips-better-communication-hiring-managers',
  shrmBench: 'https://www.shrm.org/content/dam/en/shrm/research/benchmarking/recruiting/recruiting_report.pdf',
  metaview: 'https://www.metaview.ai/resources/blog/ai-hiring-alignment-report-2026-deep-dive',
  lhra: 'https://lhra.io/wp-content/uploads/2026/11/LHRA-2026-Talent-Acquisition-Trends-Report.pdf',
  totaljobs: 'https://www.totaljobs.com/recruiter-advice/hiring-people/whats-slowing-down-your-hiring/',
  hbs: 'https://www.hbs.edu/managing-the-future-of-work/Documents/research/Skills-Based%20Hiring.pdf',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// SHRM Benchmarking Report: Recruiting (data January to March 2025), nonexecutive median.
export const SHRM_MEDIAN_DAYS = 44

// ------------------------------------------------------------------------------
// the made-up search used throughout: a night dispatch supervisor at Brightwell Freight
// ------------------------------------------------------------------------------
export type FormRow = { key: string; label: string; minutes: number; line: string }

// The agenda and the form share one order, so the hero can fill each row as its block ends.
export const FORM: FormRow[] = [
  { key: 'why', label: 'Why now', minutes: 5, line: 'Nights run without a lead; a 1 a.m. breakdown sat until 6 a.m.' },
  { key: 'outcomes', label: '90-day outcome', minutes: 10, line: 'Night on-time pickups from 88% to 93% by April' },
  { key: 'musts', label: 'Must-haves', minutes: 10, line: 'Led a shift of 5+, works nights, has handled a bad night alone' },
  { key: 'pay', label: 'Pay and level', minutes: 5, line: '$68,000 to $78,000 approved; above that, the VP of Ops signs' },
  { key: 'loop', label: 'Interview loop', minutes: 7, line: 'Screen, then Marcus 45 min, then day lead 30 min. Marcus decides' },
  { key: 'feedback', label: 'Feedback deal', minutes: 5, line: 'Yes or no with one reason, within 2 business days' },
  { key: 'readback', label: 'Read back', minutes: 3, line: 'Three profiles Thursday; Marcus replies by Monday noon' },
]
