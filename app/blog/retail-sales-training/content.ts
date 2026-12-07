import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'retail-sales-training',
  title: 'Retail Sales Training for New Store Staff: Six Floor Moments, the Words for Each, and a Four-Week Practice Plan',
  seoTitle: 'Retail Sales Training: Six Floor Moments, a 4-Week Plan',
  description:
    'Retail sales training for new store staff: six moments of a store visit, a line for each, a pass mark per moment, course prices from $35 and a 4-week plan.',
  datePublished: '2026-12-07',
  faqs: [
    {
      q: 'What is retail sales training?',
      a: 'Retail sales training teaches store associates to turn a browser into a buyer in one visit: greet without pressure, find out who the purchase is for, recommend two or three options, handle price questions without discounting, suggest a fitting add-on and ask for the sale at the till. The Retail Doctor describes a typical store sale as one visit of about 20 minutes, so the training is about short, live conversations rather than long sales cycles.',
    },
    {
      q: 'What should be included in retail sales training?',
      a: 'Six selling moments (greet, discover, recommend, price, add-on, close), product knowledge for the lines the associate sells, the store’s return and price policies in words the associate can say out loud, and a way to practice each moment before peak hours. Policies, till training and safety belong in onboarding too, but they are not sales training.',
    },
    {
      q: 'How long does it take to train a new retail sales associate?',
      a: 'The US Bureau of Labor Statistics notes that most retail sales workers learn on the job. A workable plan is four weeks: shadowing and the greeting in week one, discovery and recommending in week two, price and add-ons in week three, and full practice visits in week four, with 15 minutes of rehearsed conversations a day and a pass mark for each moment before the associate covers a busy shift alone.',
    },
    {
      q: 'How much does retail sales training cost?',
      a: 'Published prices in December 2026 run from $35 for an NRF Foundation micro-credential and $99 for its online Retail Industry Fundamentals course, to $550 per participant for MOHR Retail’s three live virtual sessions ($850 with a DiSC module). The Retail Doctor’s SalesRX online program lists $590 a month for up to five users. Practice time is extra: 15 minutes a day for four weeks is five hours of an associate’s time, about $85 at the May 2025 BLS median wage of $17.03 an hour.',
    },
    {
      q: 'What are the steps of a retail sale?',
      a: 'Most programs use some version of six steps: greet and approach, discover needs, recommend and demonstrate, handle objections such as price, suggest add-ons, and close at the till with loyalty sign-up and the return policy. Some add clienteling, which means following up with a customer after the visit.',
    },
    {
      q: 'How should retail staff respond to “just looking”?',
      a: 'Accept it, then give the shopper something useful without a question they can refuse: where the new range is, where the fitting rooms are, and your name if they want a second opinion. Come back once, later, with a specific comment about what they are holding. “Let me know if you need anything” ends the conversation, and it is the line most new associates use.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 7, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'six-moments', label: 'Six moments of a visit' },
  { id: 'lines', label: 'What to say in each' },
  { id: 'why-it-fails', label: 'Why training fades' },
  { id: 'programs', label: 'Programs and prices' },
  { id: 'plan', label: 'Four-week plan' },
  { id: 'practice-cost', label: 'Cost of practice time' },
  { id: 'managers', label: 'Coaching on the floor' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 7, 2026.
export const SRC = {
  retailDoc101: 'https://www.retaildoc.com/retail-101/retail-sales-training',
  retailDocGood: 'https://www.retaildoc.com/blog/what-makes-a-good-retail-sales-training-program',
  yoobic: 'https://yoobic.com/blog/retail-sales-training/',
  mohr: 'https://mohrretail.com/retail-training-programs/retail-ready-training-programs/sales-associate-training-program/retail-sales-training-progra',
  riseInd: 'https://nrffoundation.org/rise-up/individual/retail-industry-fundamentals',
  risePrices: 'https://nrffoundation.org/rise-up/credentials/updates',
  blsTable: 'https://www.bls.gov/news.release/ocwage.t01.htm',
  blsOoh: 'https://www.bls.gov/ooh/sales/retail-sales-workers.htm',
  blsRetail: 'https://www.bls.gov/iag/tgs/iag44-45.htm',
  deputy: 'https://www.deputy.com/blog/retail-employee-training-timeline',
  disprz: 'https://disprz.ai/template/retail-sales-training-template',
  icsc: 'https://www.icsc.com/news-and-views/icsc-exchange/set-up-an-effective-sales-training-program-in-5-easy-steps',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// Wages: BLS OEWS May 2025 medians. AI minutes: Tough Tongue AI Business plan rate (Dec 2026).
export const rates = {
  associate: 17.03,
  supervisor: 23.18,
  aiPerMinute: 0.1,
  conversationMinutes: 3,
}

export type MomentId = 'greet' | 'discover' | 'recommend' | 'price' | 'addon' | 'close'

export type Moment = {
  id: MomentId
  name: string
  minute: number
  shopper: string
  weak: string
  weakStamp: string
  strong: string
  strongStamp: string
  why: string
  pass: string
}

// Example lines written for this guide; store policies in them are examples.
export const MOMENTS: Moment[] = [
  {
    id: 'greet',
    name: 'Greet',
    minute: 0,
    shopper: '“Just looking, thanks.”',
    weak: '“Okay, let me know if you need anything.”',
    weakStamp: 'Conversation over',
    strong: '“Take your time. The new range is on this wall and fitting rooms are at the back. I’m Priya if you want a second opinion.”',
    strongStamp: 'Door left open',
    why: 'It gives the shopper something useful and no yes or no question to refuse.',
    pass: 'Greets within a minute with no yes or no question',
  },
  {
    id: 'discover',
    name: 'Discover',
    minute: 2,
    shopper: '“I need a jacket.”',
    weak: '“This one’s our best seller, and it’s on offer this week.”',
    weakStamp: 'Pitched too soon',
    strong: '“Sure. Is it for every day, or something specific like the commute or a trip?”',
    strongStamp: 'Asked what it’s for',
    why: 'One question changes which three jackets you show, so the next minute is shorter.',
    pass: 'Asks who or what it is for before showing a product',
  },
  {
    id: 'recommend',
    name: 'Recommend',
    minute: 6,
    shopper: '“Mostly the commute. It rains a lot.”',
    weak: '“We have all of these, they’re all really good.”',
    weakStamp: 'Too many options',
    strong: '“Then I’d look at these two. This one is lighter, this one is fully waterproof. Want to try both on?”',
    strongStamp: 'Two options, one reason',
    why: 'Two or three options tied to what the shopper said, plus a reason to try them on.',
    pass: 'Shows two or three options, each tied to something the shopper said',
  },
  {
    id: 'price',
    name: 'Price',
    minute: 11,
    shopper: '“I saw this cheaper online.”',
    weak: '“Let me ask my manager if we can do a discount.”',
    weakStamp: 'Margin given away',
    strong: '“Could be. Was it this exact one, in your size? Here you can check the fit now and swap it today if it’s wrong.”',
    strongStamp: 'Clarified first',
    why: 'It finds out what the objection is before answering, and answers with value, not a discount.',
    pass: 'Clarifies the objection before answering and does not offer a discount first',
  },
  {
    id: 'addon',
    name: 'Add-on',
    minute: 15,
    shopper: '“Okay, I’ll take the waterproof one.”',
    weak: '“Great. Do you want anything else?”',
    weakStamp: 'Generic ask',
    strong: '“Good pick. Most people buy the spray for it the same day, because the coating wears off by spring. Want me to grab one?”',
    strongStamp: 'Add-on with a reason',
    why: 'A specific add-on with a reason the shopper cares about, offered once.',
    pass: 'Offers one specific add-on with a reason, once',
  },
  {
    id: 'close',
    name: 'Close',
    minute: 18,
    shopper: '“Can I bring it back if it doesn’t work out?”',
    weak: '“I think so, you’d have to ask at the till.”',
    weakStamp: 'Unsure of policy',
    strong: '“Yes, 30 days with the receipt. Shall I take it to the till for you, and do you want the receipt by email?”',
    strongStamp: 'Asked for the sale',
    why: 'A confident policy answer removes the last worry, then a direct ask moves to the till.',
    pass: 'States the return policy correctly and asks for the sale',
  },
]

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
