import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'why-sales-training-fails',
  title: 'Why Sales Training Fails: What the 87% Statistic Really Said, Six Places It Breaks, and an Eight-Week Plan to Fix It',
  seoTitle: 'Why Sales Training Fails, and a Plan to Make It Stick',
  description:
    'Why sales training fails: we traced the 87% statistic to its 1979 source, and it is about coaching, not memory. Six causes to check and an eight-week plan.',
  datePublished: '2026-12-13',
  faqs: [
    {
      q: 'Why does sales training fail?',
      a: 'Usually because nothing happens after it. A new skill feels awkward and makes the first few calls worse, so reps go back to what they know unless someone helps them through it. The other common causes come earlier: the training had no clear target, skill was not the real problem, reps watched instead of practicing, or managers were never taught what to listen for.',
    },
    {
      q: 'Is it true that 87% of sales training is forgotten within 30 days?',
      a: 'Not as it is usually quoted. The figure goes back to a 1979 article by Neil Rackham about a Xerox study. It said 87 percent of the skills change was lost in the absence of follow-up coaching, gave no time period, and said losses for knowledge were much smaller. A 1990 article he co-wrote added “within one month”. Later versions dropped the part about coaching. We could not find the Xerox study itself.',
    },
    {
      q: 'What is sales training reinforcement?',
      a: 'Sales training reinforcement is everything planned after the training event so that reps use the skill on real calls: spaced practice, recall quizzes, a manager who listens for the behavior and corrects one thing, and a check on live calls a few weeks later. It works best when it is designed and scheduled before the training, with the manager’s time already in the calendar.',
    },
    {
      q: 'How do you reinforce sales training?',
      a: 'Pick one to three behaviors you can hear on a call. Teach managers to do and score them first. Then give each rep about 15 minutes of practice a week and one reviewed call clip a week, for eight weeks. Space the practice out instead of repeating it the next day, use situations reps bring from their own deals, and count the behavior on live calls before and after.',
    },
    {
      q: 'How long after training should the first follow-up happen?',
      a: 'It depends how long the skill must last. In a 2008 study of fact learning, the best gap before a review was about 3 days when people were tested a week later, 12 days for ten weeks later and 27 days for a year later. Those were trivia facts, not sales calls, so treat them as a starting point. For most teams, a first practice in week two is reasonable.',
    },
    {
      q: 'How do you know if sales training worked?',
      a: 'Count one behavior on recorded calls. Before the training, listen to five calls per rep and note how many contain it. Count again in week four and week eight. If the behavior did not change, the training did not work, whatever the feedback forms say. If the behavior changed and results did not, you trained the wrong thing. Both answers are useful.',
    },
  ],
}

export const meta = {
  category: 'Coaching Guide',
  date: 'December 13, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'statistic', label: 'Where 87% comes from' },
  { id: 'dip', label: 'Why reps go back' },
  { id: 'causes', label: 'Six places it breaks' },
  { id: 'evidence', label: 'What makes it stick' },
  { id: 'timing', label: 'When to follow up' },
  { id: 'plan', label: 'Eight-week plan' },
  { id: 'practice-tools', label: 'Practice tools' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 13, 2026.
export const SRC = {
  rackham1979: 'https://assets.td.org/m/3fc6c7940864a273/original/THE-COACHING-CONTROVERSY.pdf',
  rackham1990: 'https://assets.td.org/m/376fde6c52b91ca9/original/Sales-Training-in-the-1990s.pdf',
  sbi: 'https://sbigrowth.com/insights/sales-training-closing',
  atd2023: 'https://wearemci.us/files/ATD_2023_State_of_Sales_Training.pdf',
  clario: 'https://clariosales.com/en/blog/the-87-percent-that-never-existed',
  ebbinghaus: 'https://psychclassics.yorku.ca/Ebbinghaus/memory7.htm',
  murre: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644',
  thalheimer: 'https://www.worklearning.com/2010/12/14/how-much-do-people-forget',
  taylor: 'https://psycnet.apa.org/fulltext/2005-08269-007.html',
  kauffeld: 'https://www.researchgate.net/publication/224140389_Sales_training_Effects_of_spaced_practice_on_training_transfer',
  cepeda: 'https://laplab.ucsd.edu/articles/Cepeda%20et%20al%202008_psychsci.pdf',
  roediger: 'https://learninglab.psych.purdue.edu/downloads/2006/2006_Roediger_Karpicke_PsychSci.pdf',
  atdPoll: 'https://www.td.org/content/atd-blog/why-sales-training-fails-and-what-you-can-do-about-it',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// The same number in four publications. `unless` is null once the condition is dropped.
export type Version = { year: string; where: string; lost: string; unless: string | null; when: string }

export const VERSIONS: Version[] = [
  {
    year: '1979',
    where: 'Neil Rackham, on a Xerox study',
    lost: 'of the skills change',
    unless: 'with no follow-up coaching',
    when: 'No time given',
  },
  {
    year: '1990',
    where: 'Rackham and Wilson, same journal',
    lost: 'of skill',
    unless: 'if not followed by coaching',
    when: 'Within one month',
  },
  {
    year: '2016',
    where: 'A consultancy blog, crediting Xerox',
    lost: 'of new knowledge',
    unless: null,
    when: 'Within 12 weeks',
  },
  {
    year: '2023',
    where: 'A sponsor’s note, crediting Gartner',
    lost: 'of the information',
    unless: null,
    when: 'Within a month',
  },
]

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
