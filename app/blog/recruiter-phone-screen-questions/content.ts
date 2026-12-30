import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'recruiter-phone-screen-questions',
  title: 'Recruiter Phone Screen Questions: What to Ask, How to Score Each Answer, and What Never to Ask',
  seoTitle: 'Recruiter Phone Screen Questions: Ask, Score, Never Ask',
  description:
    'Recruiter phone screen questions in the order to ask them, weak and strong answers, a 1 to 4 score sheet with a decision rule, and the questions never to ask.',
  datePublished: '2026-12-30',
  faqs: [
    {
      q: 'What questions do recruiters ask in a phone screen?',
      a: 'In a structured screen, in this order: whether the schedule, location and pay range work; whether you are authorized to work in the country; why this role and why now; two or three questions that ask for a specific example of each must-have, such as the largest team you have led; where in the pay range you need to land and when you could start; and what you want to know about the job. If you are the candidate, prepare one specific story for each requirement in the ad.',
    },
    {
      q: 'How long is a recruiter phone screen?',
      a: 'Usually 15 to 30 minutes. PhoneScreen.AI found a median of 4.4 minutes of questioning across 2,486 screens for mostly hourly roles (October 2026), while Dover plans 30 minutes for a professional recruiter screen (November 2026). Book 15 minutes when the knockout questions were answered in the application, and 30 when several must-haves need an example or the candidate is not actively looking.',
    },
    {
      q: 'What should a recruiter never ask on a phone screen?',
      a: 'Do not ask whether someone is a citizen (ask whether they are authorized to work), about marriage, pregnancy, children or child care (the EEOC says these may be regarded as evidence of intent to discriminate), about health or disability before a conditional offer, or whether they have ever been arrested. In 18 states and Washington, D.C., private employers may not ask what an applicant earned before.',
    },
    {
      q: 'Can a recruiter ask about salary expectations?',
      a: 'Asking what someone needs is different from asking what they earned. Salary history questions are banned for private employers in 18 states and D.C. as of December 2026. The cleaner habit everywhere is to state the approved range first and then ask where in it the candidate needs to land.',
    },
    {
      q: 'How do you score a phone screen?',
      a: 'Mark the knockouts pass or fail, then rate each must-have from 1 to 4 against descriptions written before the call, for example 4 = a specific example with a result. Decide with a rule agreed with the hiring manager, such as: advance if every knockout passes, the scores total 9 or more out of 12 and none is a 1. Score straight after the call, before you compare candidates.',
    },
    {
      q: 'What happens after a recruiter phone screen?',
      a: 'The recruiter should decide and tell the candidate within two business days, either way. Ghosting is common: in Greenhouse’s 2025 Workforce and Hiring Report, 63% of US candidates said they had been ghosted after a job interview, and the initial conversation with a recruiter was named as often as the hiring manager interview (29% each).',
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
  { id: 'length', label: 'How long to book' },
  { id: 'questions', label: 'The questions, in order' },
  { id: 'answers', label: 'Weak and strong answers' },
  { id: 'score-sheet', label: 'Score sheet and rule' },
  { id: 'never-ask', label: 'What never to ask' },
  { id: 'before-after', label: 'Before and after the call' },
  { id: 'practice', label: 'Training recruiters to screen' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 30, 2026.
export const SRC = {
  phonescreen: 'http://phonescreen.ai/blog/how-long-should-a-phone-screen-be',
  dover: 'https://www.dover.com/hiring-guides/how-to-do-phone-screens',
  hireqwik: 'https://hireqwik.ai/blog/recruiter-phone-screen-template',
  interviewersignal: 'https://interviewersignal.com/blog/how-long-should-a-phone-screen-be',
  peopleops: 'https://peopleopsclub.com/resources/phone-screen-questions-template',
  shrm: 'https://www.shrm.org/topics-tools/news/talent-acquisition/tips-recruiters-how-to-conduct-effective-phone-screens',
  eeocCitizen: 'https://www.eeoc.gov/pre-employment-inquiries-and-citizenship',
  eeocHealth: 'https://www.eeoc.gov/pre-employment-inquiries-and-disability',
  eeocFamily: 'https://www.eeoc.gov/pre-employment-inquiries-and-marital-status-or-number-children',
  eeocArrest: 'https://www.eeoc.gov/pre-employment-inquiries-and-arrest-conviction',
  salaryBan: 'https://www.onetworesume.com/research/salary-history-ban-states',
  pew: 'https://www.pewresearch.org/internet/wp-content/uploads/sites/9/2020/10/PI_2020.10.30_contact-tracing_REPORT.pdf',
  greenhouse:
    'http://cdn.prod.website-files.com/66bf84e70c6fc57dbbe0187e/687530e016ce4153b861335b_Greenhouse_2025WorkforceAndHiringReport.pdf',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// the made-up role: night dispatch supervisor at Brightwell Freight, from the intake guide
// ------------------------------------------------------------------------------
export type MustKey = 'crew' | 'night' | 'record'
export type Must = { key: MustKey; tab: string; ask: string; anchors: [string, string, string, string] }

export const MUSTS: Must[] = [
  {
    key: 'crew',
    tab: 'Crew led',
    ask: '“Tell me about the largest shift or crew you’ve led. How many people, and what did you decide on your own?”',
    anchors: [
      'Has not led; describes being the go-to person',
      'Led fewer than 5, or only while covering for a boss',
      'Led 5 or more and made calls without asking',
      'Led 5 or more and gives one hard call with its result',
    ],
  },
  {
    key: 'night',
    tab: 'Worst night',
    ask: '“Tell me about your worst night at work in the last year. What went wrong, and what did you do before morning?”',
    anchors: [
      'No example, or blames the team',
      'An example, but handed the problem up',
      'Handled it alone, steps in a sensible order',
      'Handled it alone, gives a number for the result and what changed after',
    ],
  },
  {
    key: 'record',
    tab: 'Nights record',
    ask: '“How long have you worked nights, and what made it work or stop working?”',
    anchors: [
      'Has not worked nights; expects it to be fine',
      'Some nights, for a few months',
      'A year or more of nights',
      'A year or more, and names the routine that makes it work',
    ],
  },
]
