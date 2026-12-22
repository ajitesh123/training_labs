import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'listing-presentation',
  title: 'Listing Presentation: What to Say at the Kitchen Table, in What Order, and How to Practice It',
  seoTitle: 'Listing Presentation: What to Say and How to Practice',
  description:
    'A listing presentation that starts with the seller: the order, what to say about price and commission under NAR’s rules, a net sheet calculator, and drills.',
  datePublished: '2026-12-22',
  faqs: [
    {
      q: 'What is a listing presentation?',
      a: 'The meeting where a homeowner decides whether to hire you to sell their home. You learn what they want from the sale, show what comparable homes sold for, recommend a price range, explain your marketing plan and terms, and ask for a decision or a dated next step. Most guides plan for about 45 minutes, usually at the seller’s kitchen table.',
    },
    {
      q: 'What should a listing presentation include?',
      a: 'The seller’s goals in their own words, three to six comparable sales with a price range, a net sheet showing proceeds at more than one price, a marketing plan with what happens in week one, and the terms: your fee, the written statement that commissions are negotiable, any payment to a buyer’s agent the seller chooses to approve, and the listing options their MLS offers. End with the listing agreement or a dated next step.',
    },
    {
      q: 'How long should a listing presentation be?',
      a: 'About 45 minutes is the common advice, and the seller should do most of the talking in the first fifteen. Some coaches teach a much shorter version: the Mike Ferry Organization’s published script qualifies the seller with three questions and then closes for the signature in a one-minute presentation. Pick the length that fits what the seller already knows about you.',
    },
    {
      q: 'What do you say when a seller asks you to lower your commission?',
      a: 'Agree that it is a fair question, because it is: since August 2024, NAR’s practice changes require listing agreements to say in conspicuous language that commissions are not set by law and are fully negotiable. Then show the seller’s net proceeds at both fees and what your fee pays for. If they do not need part of the work, a lower fee for less work is an honest trade.',
    },
    {
      q: 'How many agents do home sellers interview?',
      a: 'Usually one. In NAR’s 2026 Profile of Home Buyers and Sellers, 79% of recent sellers contacted only one agent before choosing. Sellers said reputation was the most important factor (31%), followed by honesty and trustworthiness (24%); only 4% said the agent’s commission decided it.',
    },
    {
      q: 'How do you practice a listing presentation?',
      a: 'In short rounds with a partner who plays a seller with a number already in mind. Practice the opening questions, the price talk, and the terms separately before running the whole meeting, and score must-pass items, such as saying that the commission is negotiable and asking for a next step, apart from skill items. Record each round and review one moment, not the whole hour.',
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
  { id: 'one-agent', label: 'Most sellers call one agent' },
  { id: 'order', label: 'The order that works' },
  { id: 'script', label: 'What to say, part by part' },
  { id: 'terms', label: 'Commission and listing options' },
  { id: 'objections', label: 'Seller objections' },
  { id: 'checklist', label: 'What to bring' },
  { id: 'practice', label: 'How to practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 22, 2026.
export const SRC = {
  narProfile: 'https://tcsr.realtor/wp-content/uploads/2026/11/2026-NAR-Profile-of-Buyers-and-Sellers.pdf',
  narNews: 'https://www.nar.realtor/news/real-estate-news/buyers-sellers-rely-on-agents-more-than-ever-heres-why',
  narTakeaways:
    'https://www.nar.realtor/news/economists-outlook/top-10-takeaways-from-nars-2026-profile-of-home-buyers-and-sellers',
  narSettlementFaq: 'https://www.nar.realtor/sites/default/files/2024-10/nar-settlement-faq-2024-10-29.pdf',
  narMlos: 'https://www.nar.realtor/about-nar/policies/multiple-listing-options-for-sellers',
  mikeFerry:
    'https://assets-prod.mikeferry.com/wp-content/uploads/2024/04/29082322/24-04-26-Listing-Presentation-Script.pdf',
  infina: 'https://infina.ai/news/listing-presentation',
  realai: 'https://realai.com/learn/roles/real-estate-agents/listing-presentation',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// NAR 2026 Profile of Home Buyers and Sellers (sales July 2025 to June 2026), chapter 7.
export const SELLER_DATA = {
  agents: [
    { label: 'One agent', value: 79, highlight: true },
    { label: 'Two', value: 12 },
    { label: 'Three', value: 7 },
    { label: 'Four', value: 2 },
    { label: 'Five or more', value: 1 },
  ],
  decided: [
    { label: 'Reputation of the agent', value: 31, highlight: true },
    { label: 'Honest and trustworthy', value: 24 },
    { label: 'Friend or family member', value: 15 },
    { label: 'Knows the neighborhood', value: 11 },
    { label: 'Caring, a good listener', value: 5 },
    { label: 'The agent’s commission', value: 4 },
    { label: 'The agent’s firm', value: 3 },
  ],
  wanted: [
    { label: 'Market the home to buyers', value: 20, highlight: true },
    { label: 'Price it competitively', value: 20, highlight: true },
    { label: 'Sell within a timeframe', value: 17 },
    { label: 'Find a buyer', value: 15 },
    { label: 'Fix it up to sell for more', value: 14 },
    { label: 'Negotiate with buyers', value: 7 },
    { label: 'Paperwork and settlement', value: 4 },
  ],
}

// NAR 2026 Profile: median price of agent-assisted sales over the survey year.
export const MEDIAN_AGENT_SALE = 455000
