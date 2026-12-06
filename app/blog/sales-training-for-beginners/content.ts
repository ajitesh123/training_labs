import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'sales-training-for-beginners',
  title: 'Sales Training for Beginners: A Four-Week Plan With Daily Drills, Free Courses and a Pass Mark for Each Week',
  seoTitle: 'Sales Training for Beginners: A Four-Week Plan',
  description:
    'Sales training for beginners in four weeks: five skills to learn first, 30-minute daily drills, free and paid courses with prices, and a pass mark each week.',
  datePublished: '2026-12-06',
  faqs: [
    {
      q: 'What should sales training for beginners cover?',
      a: 'Five skills, in this order: understanding the buyer and the problem you solve, asking open questions and summarizing what you heard, opening a call and explaining value as benefits rather than features, handling the common objections, and asking for a specific next step. Each one needs to be practiced out loud on short calls, not only learned from a video.',
    },
    {
      q: 'How long does it take to learn sales as a beginner?',
      a: 'Long enough to run a basic call with confidence: about four weeks of daily practice. A plan of 30 minutes a day, five days a week, with three five-minute practice calls per session gives you 60 practice calls in four weeks. Courses add the theory: HubSpot Academy’s Inbound Sales course is 3 hours 6 minutes of content, and Coursera’s Practical Selling Techniques course is listed at about 10 hours.',
    },
    {
      q: 'Are there free sales training courses for beginners?',
      a: 'Yes. In December 2026, HubSpot Academy’s Inbound Sales Certification was free, with 7 lessons, 22 videos and 5 quizzes in 3 hours 6 minutes. Cursa offered a free 5 hour 52 minute beginner course with a free certificate, and Coursera listed Chris Croft’s Practical Selling Techniques as free to enroll. None of them includes live practice with a buyer, so pair any of them with practice calls.',
    },
    {
      q: 'How much does a beginner sales course cost?',
      a: 'Self-paced online courses are cheap: on Reed.co.uk in December 2026, 474 of the 593 beginner sales course listings cost £10 to £50. A one-day classroom course costs more. PTP’s Sales: An Introduction was £450 per person in the UK, and BOTI’s one-day Sales Fundamentals in South Africa was R5,654 for one person or R2,940 each for a group of ten, excluding VAT.',
    },
    {
      q: 'How can I practice sales on my own?',
      a: 'Write a short brief for a buyer (who they are, their problem, what they use today, one objection) and have a friend play them, or use an AI buyer. Run three five-minute calls, record them, then listen to one and score yourself on three things: did you ask before you pitched, did you tie a benefit to something the buyer said, and did you ask for a next step.',
    },
    {
      q: 'What is the first thing to learn in sales?',
      a: 'To ask before you pitch. Most beginners lead with the product. The first habit to build is asking two open questions about the buyer’s situation and summarizing their answer in one sentence before you mention what you sell. Everything else, from benefits to objections, depends on what you learn in those first two minutes.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 6, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'five-skills', label: 'The five skills to learn first' },
  { id: 'benefits', label: 'Features vs benefits' },
  { id: 'courses', label: 'Courses for beginners' },
  { id: 'four-week-plan', label: 'The four-week plan' },
  { id: 'daily-drill', label: 'The 30-minute daily drill' },
  { id: 'mistakes', label: 'Beginner mistakes' },
  { id: 'managers', label: 'If you are training a new rep' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 6, 2026.
export const SRC = {
  hubspot: 'https://academy.hubspot.com/courses/inbound-sales',
  coursera: 'https://www.coursera.org/learn/sales-practical',
  cursa: 'https://cursa.app/en/free-course/sales-training-for-beginners-chfd',
  reed: 'https://www.reed.co.uk/courses/sales-training/cpd/beginner',
  ptp: 'https://www.ptp.co.uk/training-courses/sales-training/sales-an-introduction',
  boti: 'https://www.boti.co.za/courses/sales-skills-basic-training-course-course',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// The plan used by the figures: 30 minutes a day, five days a week, for four weeks.
export const plan = {
  days: 5,
  calls: 3,
  minutes: 5,
  weeks: 4,
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
