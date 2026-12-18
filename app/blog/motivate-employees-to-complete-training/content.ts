import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'motivate-employees-to-complete-training',
  title: 'How to Motivate Employees to Complete Training: Find Where They Stop, Then Fix That One Step',
  seoTitle: 'How to Motivate Employees to Complete Training: 5 Fixes',
  description:
    'How to motivate employees to complete training: find the step where people stop, fix that one, and count practice instead of clicks. With research and a plan.',
  datePublished: '2026-12-18',
  faqs: [
    {
      q: 'How do you motivate employees to complete training?',
      a: 'Find the step where they stop before you push harder. People who never open it need time on the calendar. People who start and stall need a smaller piece. People who finish once and never return need a pass mark instead of a finish line. People who only do it at the deadline need a reason that depends on it, such as their first live call. Then ask their manager to mention it every week.',
    },
    {
      q: 'Why don’t employees complete training?',
      a: 'The most common reason employers hear is time. In iSpring’s 2026 survey of training professionals, 81% said employees explain skipping training by being too busy, and 32% said employees claim they already know the material. Time is usually real: if nobody booked an hour for it, the training competes with work that has a customer waiting.',
    },
    {
      q: 'Should employee training be mandatory or voluntary?',
      a: 'It depends on the skill and on the manager. In a study of 311 trainees from eight companies, people who chose their training more freely were more motivated to use it, and a supervisor’s support mattered most when the training was required. A 2025 study suggested voluntary for soft skills and mandatory for hard skills. If you require it, make sure managers follow up.',
    },
    {
      q: 'Do incentives help employees finish training?',
      a: 'Rewards for finishing teach people to finish, not to learn. A Training Industry article put it plainly: incentives encourage a focus on ending the training. Reward a shown skill instead, such as passing a realistic role play, or tie the training to something people already want, like taking live calls or getting new leads.',
    },
    {
      q: 'How do you get sales reps to practice role plays?',
      a: 'Book two short slots a week, around ten minutes each, at a fixed moment such as after the morning stand-up. Give each rep one scenario they actually face, set a pass mark, and have the manager ask every Friday to hear the best attempt. Let reps practice privately first, with an AI buyer or a peer, so the first try is not in front of the team.',
    },
    {
      q: 'What should you measure instead of training completion rate?',
      a: 'Track four numbers for each assignment: how many people started, how many finished, how many came back for a second try, and how many passed a pass mark. For skills, the second try and the pass mark matter most, because a completion rate can look healthy while almost nobody practiced more than once.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 18, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'where-they-stop', label: 'Where people stop' },
  { id: 'too-busy', label: '“Too busy”' },
  { id: 'manager', label: 'The manager’s part' },
  { id: 'required', label: 'Required or optional?' },
  { id: 'smaller', label: 'Make it smaller' },
  { id: 'rewards', label: 'Rewards that work' },
  { id: 'measure', label: 'What to count' },
  { id: 'plan', label: 'A four-week plan' },
  { id: 'ai-practice', label: 'Where AI practice fits' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 18, 2026.
export const SRC = {
  ispring: 'https://www.ispring.com/knowledge-hub/employee-resistance-to-training',
  hbs: 'https://www.hbs.edu/ris/Publication%20Files/25-045_1c5a1d13-a61d-41d2-b8b4-2e5971ea23e0.pdf',
  salamon: 'https://onlinelibrary.wiley.com/doi/full/10.1002/hrdq.21428',
  jong: 'https://onlinelibrary.wiley.com/doi/10.1111/ijtd.12371',
  gollwitzer: 'https://www.sciencedirect.com/science/article/pii/S0065260106380021',
  nci: 'https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions',
  tiIncentives: 'https://trainingindustry.com/articles/performance-management/4-ways-to-motivate-employees-to-embrace-training',
  maxit: 'https://maxit.com/blog/how-do-you-get-employees-to-complete-required-training',
  nsw: 'http://www.nsw.gov.au/departments-and-agencies/behavioural-insights-unit/blog/helping-public-servants-turn-training-into-impact',
  pennFoster: 'http://partners.pennfoster.edu/blog/2026/march/10-tips-to-motivate-employees-to-complete-training',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// Tough Tongue AI team plans, read from the pricing page on December 18, 2026.
export const PLANS = [
  { name: 'Business', price: 299, seats: 15, minutes: 2990, extra: 0.1 },
  { name: 'Growth', price: 499, seats: 25, minutes: 6000, extra: 0.0832 },
  { name: 'Momentum', price: 999, seats: 50, minutes: 13000, extra: 0.0768 },
] as const

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
