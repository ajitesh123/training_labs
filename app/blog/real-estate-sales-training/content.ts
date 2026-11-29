import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'real-estate-sales-training',
  title: 'Real Estate Sales Training: Programs, Costs and the Conversations Agents Should Practice',
  seoTitle: 'Real Estate Sales Training: Programs, Costs, Role Plays',
  description:
    'Real estate sales training after the license: prices from $20 a month to $1,500, the buyer agreement rule since August 2024, and the role plays to run.',
  datePublished: '2026-11-29',
  faqs: [
    {
      q: 'What is real estate sales training?',
      a: 'Training that teaches licensed agents how to win and keep clients: calls to their sphere and past clients, buyer consultations, the written buyer agreement, listing appointments, pricing conversations, commission questions and offer negotiation. It is separate from pre-licensing education, which prepares agents for the state exam and covers law and practice rather than conversations.',
    },
    {
      q: 'How much does real estate sales training cost?',
      a: 'Published prices in November 2026 run from about $20 a month to $1,500 a month. Ninja Selling’s video membership is $19.99 a month, Sell It (Ryan Serhant) membership is listed at $24.92 a month, Buffini’s 100 Days to Greatness lists at $495, Mike Ferry Organization courses run $200 to $595 a month with three-month commitments, and Tom Ferry coaching is $99 (Pivot), $749 (Core) or $1,299 (Elite) a month. One-to-one PRO coaching from Sell It is $1,500 a month.',
    },
    {
      q: 'Do agents need a written buyer agreement before showing a home?',
      a: 'Yes, for MLS participants working with a buyer. Since August 17, 2024, the NAR settlement practice changes require a written agreement before touring a home, in person or by live virtual tour. The agreement must state the agent’s compensation in an objective way, cap what the agent can receive from any source, and say that commissions are not set by law and are fully negotiable. Talking to a buyer at an open house does not require one.',
    },
    {
      q: 'What should real estate agents role play?',
      a: 'The conversations that decide income: a call to a past client or friend, the buyer consultation and agreement, the listing appointment, the pricing talk with a seller who wants a higher number, the commission question, and presenting or countering an offer. Practice each one out loud with someone playing the client, and score it against a short checklist.',
    },
    {
      q: 'How should an agent answer “Will you lower your commission?”',
      a: 'Do not cave and do not claim the fee is fixed, because commissions are negotiable by law. Ask what prompted the question, show what the fee pays for, and if the client does not need part of the service, price without it. Trading scope for price keeps the conversation about value instead of a bare number.',
    },
    {
      q: 'How often should real estate agents practice scripts?',
      a: 'Short and often works better than long and rare. Three ten-minute role plays a week gives an agent about 39 repetitions a quarter, enough to make the buyer agreement and the commission answer sound natural. Review one recording a week with a coach, broker or mentor, and pick one thing to change next week.',
    },
  ],
}

export const meta = {
  category: 'Industry Guide',
  date: 'November 29, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'license-vs-sales', label: 'License vs sales skill' },
  { id: 'conversations', label: 'Where the business comes from' },
  { id: 'buyer-agreement', label: 'The buyer agreement talk' },
  { id: 'programs', label: 'Programs and costs' },
  { id: 'commission', label: 'The commission question' },
  { id: 'role-plays', label: 'Six role plays to run' },
  { id: 'practice-plan', label: 'A practice plan' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const SRC = {
  blsOoh: 'https://www.bls.gov/ooh/sales/real-estate-brokers-and-sales-agents.htm',
  carroll:
    'https://www.carrollcc.edu/programs/professional-skills-job-training/real-estate-sales-agent-certificate',
  narNews:
    'https://www.nar.realtor/news/real-estate-news/nar-2025-profile-of-home-buyers-sellers-reveals-market-extremes',
  narProfile: 'https://www.rirealtors.org/clientuploads/documents/NAR/Homebuyers_and_sellers_trend_2025.pdf',
  narAgreements: 'https://www.nar.realtor/the-facts/written-buyer-agreements-101',
  narConsumers: 'https://www.nar.realtor/the-facts/what-the-nar-settlement-means-for-home-buyers-and-sellers',
  narMls: 'https://cms.nar.realtor/sites/default/files/2024-09/mls-policy-changes-summary-2024-09-08.pdf',
  tomFerry: 'https://www.tomferry.com/real-estate-coaching/plans',
  buffini: 'https://www.buffini.com/training/100-days-to-greatness',
  mikeFerry: 'https://www.mikeferry.com/mfo-academy',
  sellIt: 'https://sellit.com/pricing',
  ninja: 'https://www.jamilacademy.com/blog/cheap-real-estate-coaching-11-programs-under-one-hundred-dollars',
  bestSales: 'https://bestsalesteamtraining.com/sales-training-for-real-estate',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// Tough Tongue AI plans read 29 Nov 2026: Starter $20 for 150 min ($0.1333/min after);
// Business $299 for 2,990 pooled min and 15 seats ($0.10/min after).
export const plans = {
  solo: { name: 'Starter', monthly: 20, included: 150, extra: 0.1333 },
  team: { name: 'Business', monthly: 299, included: 2990, extra: 0.1 },
}
