import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'how-to-negotiate-with-procurement',
  title: 'How to Negotiate With Procurement: Give Them a Saving They Can Report Without Giving Away Your Margin',
  seoTitle: 'How to Negotiate With Procurement: Trades, Terms, Replies',
  description:
    'How to negotiate with procurement: ask how the saving is counted, trade instead of discounting, price payment terms, and answer the eight lines buyers use.',
  datePublished: '2026-12-31',
  faqs: [
    {
      q: 'How do you negotiate with procurement?',
      a: 'Treat procurement as a planned stage of the deal. Before they join, get the business buyer to write down why they chose you, agree your walk-away price internally, and rank what you can trade by what it costs you. On the call, ask how the saving will be measured, then answer every request with a trade: a lower price for a longer term, longer payment terms for a purchase order by a date, a price cap for a multi-year commitment.',
    },
    {
      q: 'What is procurement measured on?',
      a: 'Mostly savings, plus risk and compliance. In Deloitte’s 2025 Global CPO Survey of more than 260 chief procurement officers, 72% named improving margins through cost reduction as a top enterprise priority. McKinsey (June 2025) describes a business-as-usual procurement savings target of 3 to 5% a year. How a saving is counted depends on the baseline: the supplier’s first quote, the budget, the average of other bids, or the price paid last time.',
    },
    {
      q: 'Should you give procurement a discount?',
      a: 'Plan for one, but never give it for nothing. Procurement often has to show a saving, so leave room in your first number for a planned concession and attach a condition to it: a two-year term, a committed volume, or a signature by a set date. An unconditional discount teaches the buyer that asking again works.',
    },
    {
      q: 'What do you say when procurement says a competitor is cheaper?',
      a: 'Ask what the other quote includes before you answer on price: the same scope, the same service levels, implementation, training and contract length. Then compare total cost over the term and restate why the business picked you. If the scopes really are the same, offer a smaller scope at their number rather than your full scope at a lower price.',
    },
    {
      q: 'Are longer payment terms worth giving to procurement?',
      a: 'Only if you price them. Moving from net 30 to net 90 on a $120,000 contract costs you about $1,578 a year at an 8% cost of capital, the same as a 1.3% discount, and late payment makes it worse: Atradius found 43% of credit-based B2B sales in the US were overdue in 2025. Trade longer terms for something back, such as a purchase order by a date.',
    },
    {
      q: 'When does procurement get involved in a sale?',
      a: 'In many companies, after the business buyer has picked a preferred supplier and before the contract is signed, though some procurement teams run the whole process from the request for proposal. Ask your champion early who signs, what procurement will need, and how long their review takes, so the procurement stage is on the plan rather than a surprise in the last week of the quarter.',
    },
  ],
}

export const meta = {
  category: 'Skills Guide',
  date: 'December 31, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'measured', label: 'What procurement is measured on' },
  { id: 'baseline', label: 'How the saving is counted' },
  { id: 'before', label: 'Before procurement joins' },
  { id: 'trades', label: 'Your trade list' },
  { id: 'payment-terms', label: 'Payment terms are price' },
  { id: 'replies', label: 'Eight lines and replies' },
  { id: 'renewals', label: 'Renewals and price increases' },
  { id: 'practice', label: 'How to practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 31, 2026.
export const SRC = {
  deloitte: 'https://www.deloitte.com/us/en/alliances/articles/deloitte-coupa-future-of-procurement.html',
  deloitteSurvey: 'https://www.deloitte.com/content/dam/assets-zone3/us/en/docs/services/consulting/2025/us-deloitte-2025-global-cpo-survey.pdf',
  mckinsey:
    'https://www.mckinsey.com/capabilities/transformation/our-insights/aim-higher-and-move-faster-for-successful-procurement-led-transformation',
  naspo: 'https://cdn.naspo.org/RI/AnIntroductiontoKeyPerformanceIndicators.pdf',
  vendorfinder: 'https://vendorfinder.org/articles/procurement-performance-guide',
  atradius: 'https://group.atradius.com/dam/jcr:5609b617-ac29-4e30-8b01-0663a01d94bd/payment-practices-barometer-us-2025-en.pdf',
  piscari: 'https://piscari.com/secrets-of-negotiating-with-procurement',
  bbc: 'https://www.businessbuildersclub.co/blog/how-to-negotiate-with-procurement',
  ttai: 'https://www.toughtongueai.com/pricing/',
  holdTheLine: 'https://app.toughtongueai.com/library/hold-the-line-kenji-mori-procurement-6af326814d3a3803288c0f05/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// the made-up deal used by every figure
// ------------------------------------------------------------------------------
export const DEAL = {
  firstQuote: 120_000,
  baseTermsDays: 30,
  costOfCapital: 0.08,
}
