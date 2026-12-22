import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'insurance-sales-objections',
  title: 'Insurance Sales Objections: Replies for Life, Home and Auto, and Medicare Calls, and the Lines Not to Say',
  seoTitle: 'Insurance Sales Objections: Life, P&C, Medicare Replies',
  description:
    'Insurance sales objections by line: replies for life, home and auto renewals and Medicare calls, lines agents must not say, 2026 data, and drills to practice.',
  datePublished: '2026-12-22',
  faqs: [
    {
      q: 'What are the most common insurance sales objections?',
      a: 'Price, “I already have coverage,” “I need to talk to my spouse,” “send me something,” “I’ll think about it,” and “I can buy it cheaper online.” On home and auto renewals the most common one is “my premium went up and I never filed a claim.” For life insurance, cost is the top barrier: 45% of adults with a coverage gap named it in the 2026 Insurance Barometer Study from LIMRA and Life Happens.',
    },
    {
      q: 'How do you handle “life insurance is too expensive”?',
      a: 'Ask what number they had in mind before you defend anything. About three in four consumers overestimate the cost of life insurance, and adults under 31 overestimate a $250,000, 20-year term policy by about five to six times (LIMRA and Life Happens, 2026). Price a smaller amount they can start with, and never promise a rate before underwriting.',
    },
    {
      q: 'What should an agent say when a home or auto premium goes up at renewal?',
      a: 'Agree that it is fair to ask why, then compare the renewal with last year’s declarations page and separate what changed in the coverage from what changed in the rate. Offer to shop it with a date, and do not promise a lower price before you have quotes. In 2026 a record 12.9% of renewing homeowners in Matic’s data got a premium decrease, so remarketing is worth offering.',
    },
    {
      q: 'What are insurance agents not allowed to say?',
      a: 'Anything that misrepresents a policy’s benefits, terms or premium, which state unfair trade practices laws based on the NAIC model prohibit. When a sale replaces an existing life policy or annuity, the NAIC replacement model requires a signed notice, read aloud unless the client declines, no later than the application. For Medicare Advantage, federal rules ban calling a $0 premium “free” and claiming Medicare recommends a plan. Check your state and carrier rules.',
    },
    {
      q: 'How do you respond to “I already have life insurance”?',
      a: 'Treat it as good news and a fact to check: how much, who owns it, and whether it ends with a job. If the client is thinking of replacing a policy, stop and follow your state’s replacement rules before you compare, and recommend a change only when it leaves the client better off.',
    },
    {
      q: 'How should insurance agents practice objection handling?',
      a: 'In short rounds, out loud, with a partner who plays one line of business and objects twice. Score must-pass items, such as no promise of a rate before underwriting, apart from skill items, such as asking before answering. Ten to fifteen minutes three times a week beats one long workshop, and recorded rounds let a manager review the moment that matters.',
    },
  ],
}

export const meta = {
  category: 'Industry Guide',
  date: 'December 22, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'three-replies', label: 'One objection, three replies' },
  { id: 'life', label: 'Life insurance objections' },
  { id: 'renewals', label: 'Home and auto renewals' },
  { id: 'medicare', label: 'Medicare objections' },
  { id: 'table', label: 'Objection table by line' },
  { id: 'never-say', label: 'Lines not to say' },
  { id: 'practice', label: 'How to practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 22, 2026.
export const SRC = {
  limraToolkit: 'https://www.limra.com/siteassets/newsroom/liam/2026/2026-barometer-member-pr-toolkit.pdf',
  lifeHappens:
    'https://lifehappens.org/research/what-consumers-want-and-need-education-customization-and-professional-advice',
  nerdwallet: 'https://www.nerdwallet.com/insurance/homeowners/home-insurance-pricing-report-2026',
  matic: 'https://matic.com/blog/2027-home-insurance-predictions',
  blsSep: 'https://www.bls.gov/news.release/archives/cpi_10142026.htm',
  blsNov: 'https://www.bls.gov/news.release/archives/cpi_12102026.htm',
  naic880: 'https://content.naic.org/sites/default/files/model-law-880.pdf',
  naic613: 'https://content.naic.org/sites/default/files/model-law-613.pdf',
  cfrComms: 'https://www.ecfr.gov/current/title-42/section-422.2262',
  cfrContact: 'https://www.ecfr.gov/current/title-42/section-422.2264',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// NerdWallet median home premium, Q1 2026 ($2,564), and its published yearly changes
// (+7.0%, +10.8%, +4.6%). Earlier years are our arithmetic back from 2026.
export const HOME_PREMIUMS = [
  { year: 'Q1 2023', value: 2068, change: null },
  { year: 'Q1 2024', value: 2213, change: 7.0 },
  { year: 'Q1 2025', value: 2452, change: 10.8 },
  { year: 'Q1 2026', value: 2564, change: 4.6 },
] as const
