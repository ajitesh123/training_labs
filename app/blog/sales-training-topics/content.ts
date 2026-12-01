import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'sales-training-topics',
  title: 'Sales Training Topics: 40 Ideas by Role, and Which Ones Need Practice',
  seoTitle: 'Sales Training Topics: 40 Ideas by Role',
  description:
    '40 sales training topics sorted by role, from new hire to sales manager, which ones need practice instead of slides, and a 12-week plan for sales meetings.',
  datePublished: '2026-12-01',
  faqs: [
    {
      q: 'What topics should be covered in sales training?',
      a: 'Cover foundations every rep needs (product, ideal customer, sales process, listening and questioning), then the skills of each role: prospecting and qualification for SDRs; discovery, demos, pricing, objections and negotiation for account executives; renewals, expansion and at-risk accounts for account managers; and coaching, call review and forecasting for sales managers. Pick the topics your call recordings and pipeline data show are weakest, not the full list at once.',
    },
    {
      q: 'What are good sales training topics for employees who are new to sales?',
      a: 'Start with the product and the problems it solves, the ideal customer profile and buyer personas, your sales process and its exit criteria, the CRM, and two conversation skills: active listening and open questions. Add competitor positioning once they can explain your own product. Most of these can be learned from reading; listening and questioning only improve with practice.',
    },
    {
      q: 'What are the most important sales skills to train?',
      a: 'It depends on the team, but sales leaders keep naming the same gaps. In Factor 8’s survey of sales professionals (October 2026), leaders most often named prospecting and time management (49 percent each), uncovering bigger opportunities in discovery (43 percent) and building and presenting value (41 percent). The Brooks Group’s 2026 Sales Leader Report ranks pre-call planning among the top three deficiencies, alongside qualifying and differentiating.',
    },
    {
      q: 'What are good sales training ideas for sales meetings?',
      a: 'Use 30 minutes of a weekly sales meeting for one topic: 5 minutes on why it matters, 5 minutes of a manager or top rep modeling it, 15 minutes of role play in pairs on a real scenario, and 5 minutes for each rep to commit to one thing to try that week. Rotate through the topics your calls show are weakest, and repeat the lowest-scoring one instead of moving on.',
    },
    {
      q: 'How often should sales training happen?',
      a: 'Short and frequent beats long and rare. Training magazine’s 2025 Training Industry Report found employees received 40 hours of training a year on average across all topics, so a weekly 30-minute session alone uses about 26 of those hours. Weekly practice keeps skills in use between larger workshops, which are better saved for a new methodology or a new product.',
    },
    {
      q: 'Which sales training topics need role play?',
      a: 'Any topic where the rep has to say something under pressure: cold call openers, brush-offs, discovery questions, talking about price, objection handling, negotiation, renewal and price-increase conversations, and for managers, giving hard feedback. In our list of 40, 23 topics are skills like these; reading about them helps, but only rehearsal changes what comes out on a live call.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 1, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'know-do-review', label: 'Know, do, review' },
  { id: 'all-reps', label: 'Topics for all reps' },
  { id: 'sdr', label: 'Topics for SDRs' },
  { id: 'account-executives', label: 'Topics for AEs' },
  { id: 'account-managers', label: 'Topics for account managers' },
  { id: 'managers', label: 'Topics for managers' },
  { id: 'choose', label: 'How to choose' },
  { id: 'meeting-plan', label: 'A 12-week meeting plan' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// ------------------------------------------------------------------------------
// the 40 topics: our own list and classification
// ------------------------------------------------------------------------------
export type Role = 'base' | 'sdr' | 'ae' | 'am' | 'mgr'
export type Tag = 'know' | 'do' | 'review'
export type Topic = { n: number; role: Role; name: string; short: string; tag: Tag; line: string }

export const ROLES: { id: Role; label: string; section: string }[] = [
  { id: 'base', label: 'All reps', section: 'all-reps' },
  { id: 'sdr', label: 'SDRs', section: 'sdr' },
  { id: 'ae', label: 'AEs', section: 'account-executives' },
  { id: 'am', label: 'Account managers', section: 'account-managers' },
  { id: 'mgr', label: 'Managers', section: 'managers' },
]

export const TAG_LABEL: Record<Tag, string> = { know: 'Know', do: 'Do', review: 'Review' }
export const TAG_FILL: Record<Tag, string> = { know: 'bg-sky', do: 'bg-butter', review: 'bg-mint' }

export const TOPICS: Topic[] = [
  { n: 1, role: 'base', tag: 'know', name: 'Product and the problems it solves', short: 'Product', line: 'Not features: the three or four problems customers buy it to fix, in their words.' },
  { n: 2, role: 'base', tag: 'know', name: 'Ideal customer profile and buyer personas', short: 'ICP', line: 'Who buys, who signs, who blocks, and what each one worries about.' },
  { n: 3, role: 'base', tag: 'know', name: 'Your sales process and exit criteria', short: 'Process', line: 'What has to be true before a deal moves from one stage to the next.' },
  { n: 4, role: 'base', tag: 'know', name: 'CRM and sales tools', short: 'CRM', line: 'Logging calls, next steps and close dates so the forecast means something.' },
  { n: 5, role: 'base', tag: 'do', name: 'Competitor positioning', short: 'Competitors', line: 'The 30-second answer to “how are you different from X?”, said out loud until it is short and fair.' },
  { n: 6, role: 'base', tag: 'do', name: 'Active listening', short: 'Listening', line: 'Summarizing what the buyer said before responding. Easy to explain, hard to do under pressure.' },
  { n: 7, role: 'base', tag: 'do', name: 'Open questions and follow-ups', short: 'Questions', line: 'Asking “what happens if you don’t fix it?” and then asking one more.' },
  { n: 8, role: 'base', tag: 'review', name: 'Time management and prioritization', short: 'Time', line: 'A weekly look at where the hours went, against the accounts that matter most.' },
  { n: 9, role: 'sdr', tag: 'know', name: 'Account research in five minutes', short: 'Research', line: 'Three facts that make the first line specific: a trigger, a role, a likely problem.' },
  { n: 10, role: 'sdr', tag: 'do', name: 'Cold call openers', short: 'Openers', line: 'Permission, the reason for the call and a question, in under 30 seconds.' },
  { n: 11, role: 'sdr', tag: 'do', name: 'Brush-offs', short: 'Brush-offs', line: '“Not interested,” “send me an email,” “we already use someone”: a reply to each that earns one more question.' },
  { n: 12, role: 'sdr', tag: 'do', name: 'Voicemails and follow-up emails', short: 'Voicemail', line: 'A 20-second voicemail and a three-line email that point to each other.' },
  { n: 13, role: 'sdr', tag: 'know', name: 'Your qualification framework', short: 'Qualify', line: 'BANT, MEDDIC or your own: the questions, and what counts as a real answer.' },
  { n: 14, role: 'sdr', tag: 'do', name: 'Asking for the meeting', short: 'The ask', line: 'A specific time, a clear agenda, and who else should join.' },
  { n: 15, role: 'sdr', tag: 'do', name: 'Referrals inside the account', short: 'Referrals', line: 'Asking “who else owns this?” without sounding like you are going around someone.' },
  { n: 16, role: 'sdr', tag: 'review', name: 'Handoff notes to the AE', short: 'Handoff', line: 'What the buyer said, in their words, so the first AE call does not start over.' },
  { n: 17, role: 'ae', tag: 'know', name: 'Pre-call planning', short: 'Call plan', line: 'The objective, three questions and the next step you will ask for, written before the call.' },
  { n: 18, role: 'ae', tag: 'do', name: 'Discovery that finds bigger problems', short: 'Discovery', line: 'Moving from the stated need to its cost, its owner and its deadline.' },
  { n: 19, role: 'ae', tag: 'do', name: 'Tailored demos', short: 'Demos', line: 'Showing the three things discovery said matter, and skipping the rest.' },
  { n: 20, role: 'ae', tag: 'do', name: 'Building a business case', short: 'Value', line: 'Turning the buyer’s own numbers into a case the economic buyer will sign.' },
  { n: 21, role: 'ae', tag: 'do', name: 'Talking about price', short: 'Price', line: 'Saying the number without apologizing, then stopping.' },
  { n: 22, role: 'ae', tag: 'do', name: 'Objection handling', short: 'Objections', line: 'Clarify, then answer: price, timing, a competitor, and “we need to think about it.”' },
  { n: 23, role: 'ae', tag: 'do', name: 'Negotiation and concessions', short: 'Negotiate', line: 'Trading, never giving: every discount gets something back.' },
  { n: 24, role: 'ae', tag: 'review', name: 'Mutual close plans', short: 'Close plan', line: 'A shared list of steps, owners and dates to signature, checked on every call.' },
  { n: 25, role: 'am', tag: 'know', name: 'Account planning', short: 'Acct plan', line: 'Where the account could grow, who decides, and what has to happen first.' },
  { n: 26, role: 'am', tag: 'do', name: 'Business reviews', short: 'QBRs', line: 'Leading with the customer’s results, not your feature list.' },
  { n: 27, role: 'am', tag: 'do', name: 'Renewal conversations', short: 'Renewals', line: 'Starting early, with what changed for the customer since they bought.' },
  { n: 28, role: 'am', tag: 'do', name: 'Expansion discovery', short: 'Expansion', line: 'Finding the next team with the same problem, without pitching on the first call.' },
  { n: 29, role: 'am', tag: 'do', name: 'Price increase conversations', short: 'Price rise', line: 'Announcing a higher price plainly, with the reason, and holding it.' },
  { n: 30, role: 'am', tag: 'do', name: 'At-risk accounts and complaints', short: 'Saves', line: 'Listening to an unhappy customer first, then agreeing a recovery plan.' },
  { n: 31, role: 'am', tag: 'review', name: 'Executive sponsor relationships', short: 'Sponsors', line: 'Keeping a sponsor above your day-to-day contact, checked every quarter.' },
  { n: 32, role: 'am', tag: 'know', name: 'Reading account health signals', short: 'Health', line: 'Usage, support tickets and contact changes that warn of churn.' },
  { n: 33, role: 'mgr', tag: 'know', name: 'Moving from rep to manager', short: 'New mgr', line: 'What to stop doing, starting with closing your team’s deals for them.' },
  { n: 34, role: 'mgr', tag: 'do', name: 'Coaching one-on-ones', short: '1:1s', line: 'One skill, one recording and one commitment per session.' },
  { n: 35, role: 'mgr', tag: 'review', name: 'Call reviews with a rubric', short: 'Call review', line: 'Scoring calls the same way across managers, so feedback is fair.' },
  { n: 36, role: 'mgr', tag: 'do', name: 'Running role plays', short: 'Role plays', line: 'Setting a scenario, playing a believable buyer, and replaying the key moment.' },
  { n: 37, role: 'mgr', tag: 'know', name: 'Pipeline and forecast inspection', short: 'Forecast', line: 'The questions that expose a deal that is going to slip.' },
  { n: 38, role: 'mgr', tag: 'review', name: 'Deal reviews', short: 'Deal review', line: 'Testing a deal against the exit criteria, not the rep’s optimism.' },
  { n: 39, role: 'mgr', tag: 'do', name: 'Giving hard feedback', short: 'Feedback', line: 'Naming the behavior, its effect and the change, in that order.' },
  { n: 40, role: 'mgr', tag: 'do', name: 'Interviewing sales candidates', short: 'Hiring', line: 'A role play interview that shows how someone sells, not how they talk about selling.' },
]

export const SRC = {
  salesforce: 'https://www.salesforce.com/news/stories/state-of-sales-report-announcement-2026',
  salesforceStats: 'https://www.salesforce.com/sales/state-of-sales/sales-statistics',
  factor8: 'https://factor8.com/sales-statistics',
  brooks: 'https://trainingindustry.com/articles/sales/new-research-7-sales-training-takeaways-for-ld-leaders',
  trainingMag: 'https://trainingmag.com/2025-training-industry-report',
  rain: 'https://www.rainsalestraining.com/blog/sales-training-topics',
  mindtickle: 'https://www.mindtickle.com/blog/10-sales-training-topics-to-help-your-team-get-and-stay-sales-ready/',
  snapsdrDiscovery: 'https://www.snapsdr.com/blog/discovery-call-questions',
  ttai: 'https://www.toughtongueai.com/pricing/',
}
