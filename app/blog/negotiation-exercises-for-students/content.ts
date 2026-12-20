import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'negotiation-exercises-for-students',
  title: 'Negotiation Exercises for Students: Six Free Role Plays With Numbers, Timings and a Debrief',
  seoTitle: 'Negotiation Exercises for Students: 6 Free Role Plays',
  description:
    'Six free negotiation exercises for students, from middle school to law school, with secret role sheets, point tables, class timings and a debrief that sticks.',
  datePublished: '2026-12-20',
  faqs: [
    {
      q: 'What are good negotiation exercises for students?',
      a: 'Start with a short single-issue sale where each side has a secret walk-away price, move to a multi-issue job offer scored in points, then a group dispute about a shared project. Together they teach walk-away prices, trading across issues, and the interests behind positions. The six exercises in this guide come with role sheets and timings, free to copy for a class.',
    },
    {
      q: 'How do you run a negotiation exercise in class?',
      a: 'Hand out confidential role sheets, give five to ten minutes to prepare, let pairs negotiate for 15 to 30 minutes, post every pair’s result on the board, then debrief by comparing the spread of results. The results board is the lesson: students see that pairs holding identical sheets reached very different deals, and ask why.',
    },
    {
      q: 'What is a good negotiation game for high school students?',
      a: 'The bike sale works from about age 12: two students, one used bike, secret limits of $140 and $210, and 25 minutes including the debrief. For older students, the group project reset gives three people a dispute with hidden reasons behind each position, and the summer job offer adds point tables.',
    },
    {
      q: 'Where can I find negotiation simulations for college or law students?',
      a: 'Harvard’s Program on Negotiation sells more than 200 role simulations; in December 2026 Parker-Gibson cost $3.50 per participant as an educational soft copy, and most teacher’s package samples are free to download. Kellogg’s Dispute Resolution Research Center distributes more than 200 exercises, and Harvard’s International Negotiation Program offers a free student-written book of classroom exercises.',
    },
    {
      q: 'Do negotiation role plays actually teach students anything?',
      a: 'They can, if students compare cases. In a 1999 study by Loewenstein, Thompson and Gentner, 48% of management student pairs who compared two example cases before negotiating used the strategy those cases showed, against 16% of pairs who read the same cases one at a time. Without guidance the default is to split the difference: 15 of 16 untrained undergraduates in the same paper wrote a compromise.',
    },
    {
      q: 'How long should a negotiation exercise take?',
      a: 'A single-issue exercise fits in 25 to 30 minutes including the debrief, and a multi-issue one needs about 45. Plan five minutes to brief, five to ten to prepare, the negotiation itself, five minutes to post results, and at least ten minutes to debrief. Cutting the debrief to save time removes most of the learning.',
    },
  ],
}

export const meta = {
  category: 'Teaching Guide',
  date: 'December 20, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'pick', label: 'Pick by age and time' },
  { id: 'bike', label: 'Exercise 1: the bike sale' },
  { id: 'job-offer', label: 'Exercise 2: the job offer' },
  { id: 'four-more', label: 'Exercises 3 to 6' },
  { id: 'run-sheet', label: 'Run it in one class' },
  { id: 'debrief', label: 'The debrief' },
  { id: 'more-exercises', label: 'Where to find more' },
  { id: 'practice', label: 'Practice outside class' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 20, 2026.
export const SRC = {
  ponBest: 'https://www.pon.harvard.edu/daily/teaching-negotiation-daily/the-best-negotiation-exercises-role-plays-and-videos-for-the-new-semester',
  ponParker: 'https://pon.harvard.edu/shop/parker-gibson/',
  ponStore: 'https://www.pon.harvard.edu/store/role-simulations-resources',
  drrc: 'https://www.kellogg.northwestern.edu/academics-research/dispute-resolution-research-center/teaching-resources',
  drrcSite: 'https://new.negotiationexercises.com/',
  inp: 'https://inp.harvard.edu/negotiation-curriculum-for-students',
  landmark: 'https://landmarkcases.org/teaching-strategies/mock-negotiation',
  loewenstein: 'https://link.springer.com/article/10.3758/BF03212967',
  thompsonHrebec: 'https://psycnet.apa.org/record/1996-01405-004',
  thompsonLucas: 'https://www.brianjlucas.com/uploads/1/8/5/6/18565392/thompson_lucas_2014_biases_in_conflict.pdf',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// Summer job offer point tables (exercise 2). Each side sees only its own column in class.
export type Issue = { id: string; label: string; options: { label: string; cand: number; mgr: number }[] }

export const ISSUES: Issue[] = [
  {
    id: 'pay',
    label: 'Hourly pay',
    options: [
      { label: '$15', cand: 0, mgr: 60 },
      { label: '$16', cand: 20, mgr: 40 },
      { label: '$17', cand: 40, mgr: 20 },
      { label: '$18', cand: 60, mgr: 0 },
    ],
  },
  {
    id: 'weekends',
    label: 'Weekend shifts a month',
    options: [
      { label: '0', cand: 80, mgr: 0 },
      { label: '2', cand: 40, mgr: 10 },
      { label: '4', cand: 0, mgr: 20 },
    ],
  },
  {
    id: 'start',
    label: 'Start date',
    options: [
      { label: 'Jun 1', cand: 0, mgr: 60 },
      { label: 'Jun 8', cand: 5, mgr: 30 },
      { label: 'Jun 15', cand: 10, mgr: 0 },
    ],
  },
  {
    id: 'training',
    label: 'Paid barista course',
    options: [
      { label: 'Yes', cand: 20, mgr: 20 },
      { label: 'No', cand: 0, mgr: 0 },
    ],
  },
]

export const BEST_JOINT = 240
