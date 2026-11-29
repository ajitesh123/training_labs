import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'sales-role-play-rubric',
  title: 'Sales Role Play Rubric: A Free Template, Levels You Can Hear, and How to Calibrate It',
  seoTitle: 'Sales Role Play Rubric: Free Template and Scoring Guide',
  description:
    'A sales role play rubric template: five criteria, four levels you can hear, weights from sales competitions, pass or fail gates, and how to calibrate raters.',
  datePublished: '2026-11-29',
  faqs: [
    {
      q: 'What is a sales role play rubric?',
      a: 'A scoring guide for practice sales conversations. It lists a few criteria, such as discovery or objection handling, and describes what each level of performance sounds like for each one. The level descriptions are what make it a rubric rather than a checklist or a rating scale, and they are what let two managers give the same score to the same role play.',
    },
    {
      q: 'What should a sales role play rubric include?',
      a: 'Four to six criteria that match the call type, usually opening and agenda, discovery questions, listening and adapting, objection handling and the next step. Give each criterion three to five levels described as behavior you can hear, a weight that reflects the call type, and one or two pass or fail gates for things like inventing a product claim.',
    },
    {
      q: 'Should a role play rubric use a 1 to 4 or a 1 to 5 scale?',
      a: 'Either works if every level has a description. A four-level scale has no middle box, which helps raters who drift toward the center. Susan Brookhart’s 2018 review of rubrics in higher education found most used four or five performance levels.',
    },
    {
      q: 'How should criteria be weighted?',
      a: 'By what the call is for. Collegiate sales competitions publish their weights: the 2026 National Collegiate Sales Competition need discovery rubric puts 40 percent on needs identification, while its presenting solutions rubric puts 40 percent on presenting solutions. A cold call rubric should weight the opening and the next step more heavily than a demo rubric does.',
    },
    {
      q: 'How do you get managers to score role plays the same way?',
      a: 'Calibrate. Have every rater score the same three recordings alone, compare scores criterion by criterion, and rewrite any level description where raters were more than one level apart. Keep the recordings as anchors for each level. Research on rubric use finds that rater training improves agreement between raters.',
    },
    {
      q: 'Can AI score sales role plays with a rubric?',
      a: 'Yes, if each level describes something visible in the transcript, such as whether the rep asked a clarifying question before answering an objection. Treat an AI scorer like a new manager: score a few recordings by hand, compare them with the AI’s scores, and tighten the descriptions where the two disagree.',
    },
  ],
}

export const meta = {
  category: 'Coaching Guide',
  date: 'November 29, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'rubric-vs-checklist', label: 'Rubric vs checklist' },
  { id: 'template', label: 'The template' },
  { id: 'weights', label: 'How to weight it' },
  { id: 'levels', label: 'Levels you can hear' },
  { id: 'try-it', label: 'Score one yourself' },
  { id: 'calibrate', label: 'Calibrate your raters' },
  { id: 'drills', label: 'From scores to drills' },
  { id: 'by-scenario', label: 'Variations by call type' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const SRC = {
  brookhart: 'https://doi.org/10.3389/feduc.2018.00022',
  brookhartChen: 'https://www.tandfonline.com/doi/abs/10.1080/00131911.2014.929565',
  heqco: 'https://heqco.ca/wp-content/uploads/2020/06/Formatted_Rubric-Guide_FINAL.pdf',
  oakleaf: 'https://asistdl.onlinelibrary.wiley.com/doi/10.1002/asi.21030',
  li: 'https://link.springer.com/article/10.1007/s11145-022-10279-1',
  ericCalibration: 'https://eric.ed.gov/?id=ED626350',
  icsc: 'https://icsc.business.fsu.edu/sales/icscmedia/roleplay/judgesformround1andwc.pdf',
  ncscDiscovery: 'https://storage1.snappages.site/RVMH85/assets/files/NCSC-Need-Discovery-Rubric-NCSC-2026-Upd-49.pdf',
  ncscPresenting: 'https://storage1.snappages.site/RVMH85/assets/files/NCSC-Presenting-Solutions-Rubric-NCSC-20-71.pdf',
  suu: 'https://www.suu.edu/business/professional-sales/pdf/thunder-sales-rubric.pdf',
  snapsdr: 'https://www.snapsdr.com/blog/sales-call-scorecard',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// ------------------------------------------------------------------------------
// the rubric itself, shared by the template table and the figures
// ------------------------------------------------------------------------------
export type Criterion = { key: string; name: string; levels: [string, string, string, string] }

export const CRITERIA: Criterion[] = [
  {
    key: 'opening',
    name: 'Opening and agenda',
    levels: [
      'Starts pitching with no reason for the call',
      'Gives a reason, but no agenda',
      'Gives a reason and an agenda, checks the time',
      'Builds the agenda around something the buyer said; buyer agrees to it',
    ],
  },
  {
    key: 'discovery',
    name: 'Discovery questions',
    levels: [
      'Only yes or no, or leading, questions',
      'Open questions, but no follow-up',
      'Follows up at least twice on one problem',
      'Buyer states the cost of the problem in their own words',
    ],
  },
  {
    key: 'listening',
    name: 'Listening and adapting',
    levels: [
      'Talks over the buyer or ignores the answer',
      'Acknowledges the answer, then returns to the script',
      'Summarizes the buyer’s point accurately',
      'Changes the next question or pitch because of what the buyer said',
    ],
  },
  {
    key: 'objection',
    name: 'Objection handling',
    levels: [
      'Argues, or gives in at once',
      'Answers without asking what is behind the objection',
      'Asks a clarifying question before answering',
      'Clarifies, answers, and confirms the concern is settled',
    ],
  },
  {
    key: 'next',
    name: 'Next step',
    levels: [
      'Ends with “I’ll send something over”',
      'Suggests a next step with no date',
      'Agrees a next step with a date',
      'Agrees a dated next step with an owner and a purpose',
    ],
  },
]

export const LEVEL_NAMES = ['Missing', 'Attempted', 'Solid', 'Strong'] as const
