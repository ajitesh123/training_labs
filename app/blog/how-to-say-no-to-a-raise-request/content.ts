import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'how-to-say-no-to-a-raise-request',
  title: 'How to Say No to a Raise Request: What to Say, What to Show, and What Must Come With the No',
  seoTitle: 'How to Say No to a Raise Request: Scripts and Pay Data',
  description:
    'How to say no to a raise request: the answer in the first minute, where pay sits in the range, a path and a date, replies to pushback, and what they may ask.',
  datePublished: '2027-01-02',
  faqs: [
    {
      q: 'How do you say no to a raise request?',
      a: 'Say the answer in the first minute: “I looked at it properly, and I can’t give you a raise this year.” Then give the one real reason, show where their pay sits in the range for the role, say what would change the answer, and set a date to review it. Send a short written summary the same day.',
    },
    {
      q: 'What are good reasons to deny a raise?',
      a: 'Good reasons are specific, tied to the job and applied the same way to everyone in the role: the raise budget for the cycle is committed, pay is already at market, pay is at the top of the range for the role, or the person is not yet meeting a stated expectation. Check with HR before you give the reason, and never base a pay decision on a protected characteristic.',
    },
    {
      q: 'Should I answer a raise request on the spot?',
      a: 'Only if you already have the data and the authority. Otherwise thank them, say you will look at it properly, and give a date within a week or two. A fast vague answer such as “budgets are tight” is worse than a slower clear one, because it sounds like a cover and gives them nothing to work toward.',
    },
    {
      q: 'Can an employee ask what the pay range is or what coworkers earn?',
      a: 'In the US, the National Labor Relations Act protects most private-sector employees who discuss pay with each other, and the NLRB says policies banning those talks are unlawful. In California, Labor Code section 432.3 requires an employer to give an employee the pay scale for their current position on request. In the EU, Directive 2023/970 gives workers the right to request their pay level and average pay levels by sex for the same work, in writing, within two months.',
    },
    {
      q: 'What if the employee says they have another offer?',
      a: 'Do not counter in the meeting. Thank them for telling you, ask what the other role pays and includes, and say when you will answer. Then ask one question privately: would you pay this person more if they were not leaving? If yes, the raise was due anyway. If no, a counteroffer usually only delays the exit.',
    },
    {
      q: 'Should I confirm a raise denial in writing?',
      a: 'Yes. Send a short note the same day with the decision, the reason, what would change it and the review date. Keep it to what you said in the meeting. It stops the conversation being remembered as a maybe, and it is the record you both check on the review date.',
    },
  ],
}

export const meta = {
  category: 'Skills Guide',
  date: 'January 2, 2027',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'which-no', label: 'Which no is it?' },
  { id: 'the-range', label: 'Where their pay sits' },
  { id: 'first-minute', label: 'What to say' },
  { id: 'comes-with', label: 'What comes with the no' },
  { id: 'rights', label: 'What they may ask' },
  { id: 'pushback', label: 'Replies to pushback' },
  { id: 'practice', label: 'How to practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const SRC = {
  pew: 'https://www.pewresearch.org/short-reads/2022/03/09/majority-of-workers-who-quit-a-job-in-2021-cite-low-pay-no-opportunities-for-advancement-feeling-disrespected/',
  payscaleFair: 'https://www.payscale.com/content/report/2025-fair-pay-impact-report.pdf',
  payscaleMetrics: 'https://www.payscale.com/compensation-trends/compensation-metrics-defined',
  nlrb: 'https://www.nlrb.gov/about-nlrb/rights-we-protect/your-rights/your-rights-to-discuss-wages',
  caLabor: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=432.3.',
  euDirective: 'https://eur-lex.europa.eu/eli/dir/2023/970',
  euExplained: 'https://commission.europa.eu/news-and-media/news/new-eu-rules-pay-transparency-explained-2026-06-05_en',
  vsBuilt: 'https://virtualspeech.com/blog/difficult-conversations-at-work',
  vsScores: 'https://virtualspeech.com/blog/difficult-conversations',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// The worked example used by the hero and the range figure (example inputs, not data).
export const LENA = {
  min: 62000,
  max: 78000,
  pay: 76000,
  ask: 84000,
  nextMax: 92000,
}
