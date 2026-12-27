import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'pilot-program-evaluation-template',
  title: 'Pilot Program Evaluation Template for Training Pilots: What a Small Pilot Can Prove, and the One-Page Report',
  seoTitle: 'Pilot Program Evaluation Template for Training Pilots',
  description:
    'A pilot program evaluation template for training pilots: what a small pilot can prove, the questions to ask, a data plan, a comparison team and a report.',
  datePublished: '2026-12-27',
  faqs: [
    {
      q: 'What should a pilot program evaluation template include?',
      a: 'What was piloted, with whom, for how long and how it was delivered; the key evaluation questions; a data plan with a measure, source, timing and owner for each; the result for each question against a baseline and, where you can get one, a comparison group; what the pilot cost and what it would cost at full size; and a recommendation to scale up, adapt, test further or stop. The Australian Treasury’s July 2025 guide to evaluating pilot programs groups these under implementation, evidence of promise, feasibility and scalability.',
    },
    {
      q: 'What can a small training pilot prove?',
      a: 'Mostly feasibility: whether people start, keep going, do what was planned, and whether managers and admins can support it. The NIH’s National Center for Complementary and Integrative Health says pilot studies should assess feasibility and acceptability rather than test whether an intervention works. A 30-day training pilot can add an early learning signal on a fixed practice scenario, but it cannot show an effect on win rate or revenue.',
    },
    {
      q: 'How do you know the pilot caused the improvement?',
      a: 'Score a similar team that did not get the tool on the same scenario on the same days, then subtract its change from the pilot team’s change. Without that comparison, part of the gain can come from people seeing the same scenario twice, from new hires improving with time on the job, or from volunteers who were keen to begin with. With teams of ten or fifteen, report the result as a promising sign, not as proof.',
    },
    {
      q: 'What questions should a pilot evaluation survey ask?',
      a: 'Questions about behavior with a time frame and an example, not satisfaction. For example: “In the last 7 days, did you practice before a real call? Which call?” or “If we removed the tool tomorrow, what would you do instead before a hard call?” Keep the learner survey to five or six questions, ask managers to compare two recordings of the same person, and ask admins for hours spent, week by week.',
    },
    {
      q: 'What is the Success Case Method?',
      a: 'An evaluation approach from Robert Brinkerhoff that studies the most and least successful participants instead of the average. BetterEvaluation lists its five steps: focus the study, define what success looks like, survey to find the best and worst cases, interview them, and report. In a training pilot, take the heaviest and lightest users from the usage log and interview each for about 15 minutes.',
    },
    {
      q: 'What decisions can a pilot evaluation lead to?',
      a: 'Four, in the Australian Treasury’s guide: scale up when the pilot was practical, acceptable and promising; adapt when it showed potential but revealed flaws to fix first; test further when it is promising but you need a stronger test of cause before a large spend; and stop when it failed on practicality, acceptability or any sign of promise. Put the decision and its date in the report.',
    },
  ],
}

export const meta = {
  category: 'Buying Guide',
  date: 'December 27, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'what-it-can-prove', label: 'What a pilot can prove' },
  { id: 'questions', label: 'Evaluation questions' },
  { id: 'data-plan', label: 'The data plan' },
  { id: 'comparison-team', label: 'Was it the tool?' },
  { id: 'survey-questions', label: 'Survey questions' },
  { id: 'success-cases', label: 'Interview the extremes' },
  { id: 'report-template', label: 'Report template' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 27, 2026.
export const SRC = {
  treasury: 'https://evaluation.treasury.gov.au/sites/evaluation.treasury.gov.au/files/2025-07/guide-evaluating-pilot-programs.pdf',
  nccih: 'https://www.nccih.nih.gov/grants/pilot-studies-common-uses-and-misuses',
  eef: 'https://d2tic4wvo1iusb.cloudfront.net/production/documents/evaluation/EEF_pilot_report_template_2024.pdf',
  kirkpatrick: 'https://www.kirkpatrickpartners.com/the-kirkpatrick-model/',
  sCM: 'https://www.betterevaluation.org/methods-approaches/approaches/success-case-method',
  fcps: 'https://apps.fcps.org/forms/download/56',
  smartsheet: 'https://www.smartsheet.com/content/project-evaluation-templates',
  nsw: 'https://www.nsw.gov.au/sites/default/files/noindex/2025-12/Evaluation%20report%20template.pdf',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
