import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'meddic-discovery-questions',
  title: 'MEDDIC Discovery Questions: What to Ask for Each Letter, the Follow-Up When the Answer Is Vague, and the Pass Mark',
  seoTitle: 'MEDDIC Discovery Questions: Follow-Ups and Pass Marks',
  description:
    'MEDDIC discovery questions for each letter, the vague answer you will hear, the follow-up that gets a fact, which call to ask it on, and what to write down.',
  datePublished: '2026-12-29',
  faqs: [
    {
      q: 'What are the best MEDDIC discovery questions?',
      a: 'Questions that ask for a number, a name or a date, ideally about something that already happened. For example: which number would move if this worked, and what is it today (Metrics); who approved the last purchase this size (Economic buyer); what would rule an option out (Decision criteria); what happened after you picked the last vendor (Decision process); what made you take this call now (Identify pain); and who else wants this fixed (Champion).',
    },
    {
      q: 'How many MEDDIC questions should you ask on a discovery call?',
      a: 'Fewer than the full list. Gong Labs, analyzing over 519,000 B2B sales calls, found discovery calls went best with 11 to 14 targeted questions, and success fell back to average above that. Top reps also spread their questions through the call instead of front-loading them. That is roughly two questions per MEDDIC letter, so plan which letters belong on the first call and save the rest for later ones.',
    },
    {
      q: 'What should you do when a buyer gives a vague answer to a MEDDIC question?',
      a: 'Ask one follow-up that turns the answer into a fact: ask about the last time it happened, ask for a unit (hours, dollars, days), ask for a person’s name, or ask what happens on the date they mention. If the answer is still vague, write “unknown” in your notes rather than a guess, and put that letter on the next call’s agenda.',
    },
    {
      q: 'What is the difference between MEDDIC and MEDDPICC questions?',
      a: 'MEDDIC has six elements: Metrics, Economic buyer, Decision criteria, Decision process, Identify pain and Champion. MEDDPICC adds Paper process (every step from a yes to a signature, such as legal, security and procurement) and Competition (every alternative, including doing nothing). The questions for the first six do not change; MEDDPICC adds questions you usually ask later in the deal.',
    },
    {
      q: 'How do you ask about the economic buyer without offending your contact?',
      a: 'Ask about the past instead of their authority. “Who approved the last purchase about this size, and what did they ask to see?” is easier to answer truthfully than “Are you the decision maker?”, and it gives you a name and that person’s priorities. Then offer to prepare something your contact can take to them.',
    },
    {
      q: 'Who created MEDDIC?',
      a: 'According to MEDDICC, Dick Dunkel created MEDDIC in 1996 at PTC, working under John McMahon alongside Jack Napoli. It came from a study of why PTC won, lost and slipped deals. MEDDPICC, which adds Paper process and Competition, came later.',
    },
  ],
}

export const meta = {
  category: 'Skills Guide',
  date: 'December 29, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'how-many', label: 'How many per call' },
  { id: 'which-call', label: 'Which letter, which call' },
  { id: 'questions', label: 'Questions by letter' },
  { id: 'follow-up', label: 'When the answer is vague' },
  { id: 'pass-marks', label: 'Score your deal' },
  { id: 'backfire', label: 'Questions that backfire' },
  { id: 'practice', label: 'How to practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 29, 2026.
export const SRC = {
  gong: 'https://www.gong.io/blog/nailing-your-sales-discovery-calls',
  forrester: 'https://forrester.com/press-newsroom/forrester-2026-the-state-of-business-buying/',
  meddiccHistory: 'https://meddicc.com/resources/who-created-meddic',
  meddiccQuestions: 'https://meddicc.com/resources/meddpicc-questions',
  telemarketing: 'https://www.telemarketing.com/blog/meddic-questions',
  rafiki: 'https://getrafiki.ai/sales/meddic-discovery-questions-30-questions-letter-by-letter',
  snapBant: 'https://www.snapsdr.com/blog/bant-vs-meddic',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// the letters, with one made-up deal running through every figure
// ------------------------------------------------------------------------------
// The deal: a field-service scheduling app sold to Northwind Heating & Air, a
// 60-technician HVAC company. Names, numbers and dates are invented.
export type LetterKey = 'M' | 'E' | 'DC' | 'DP' | 'I' | 'C' | 'P' | 'CO'

export type Letter = {
  key: LetterKey
  letter: string
  name: string
  extra?: boolean
  ask: string
  vague: string
  follow: string
  pass: string
  example: string
}

export const LETTERS: Letter[] = [
  {
    key: 'M',
    letter: 'M',
    name: 'Metrics',
    ask: '“If this works, which number moves, and what is it today?”',
    vague: '“We’d just be more efficient.”',
    follow: '“Efficient in what you’d measure: jobs per tech a day, overtime hours or callbacks? What was it last month?”',
    pass: 'A metric, today’s value, a target and who reports it',
    example: '3.1 jobs per tech a day in November, target 3.6 by May. Priya in ops reports it weekly.',
  },
  {
    key: 'E',
    letter: 'E',
    name: 'Economic buyer',
    ask: '“Who approved the last purchase about this size?”',
    vague: '“Finance handles that.”',
    follow: '“Who in finance, and what did they ask to see the last time?”',
    pass: 'A named person who can release the money, and their priority heard firsthand',
    example: 'Dana, the CFO, approves anything over $40,000. Met her on January 14; she wants overtime down.',
  },
  {
    key: 'DC',
    letter: 'D',
    name: 'Decision criteria',
    ask: '“When you compare options, what will you judge them on, and what would rule one out?”',
    vague: '“Price and ease of use.”',
    follow: '“Easy for whom, dispatchers or techs? What would they have to do in the trial for you to call it easy?”',
    pass: 'A written list the buyer agrees with, deal-breakers marked',
    example: 'Dispatch a job in under 2 minutes; sync with their accounting system. No offline mode rules it out.',
  },
  {
    key: 'DP',
    letter: 'D',
    name: 'Decision process',
    ask: '“What are the steps between today and a decision, and who owns each?”',
    vague: '“We’ll decide soon.”',
    follow: '“Walk me through the last software you bought. What happened after you picked it, and how long did each step take?”',
    pass: 'Steps, owners and dates, with the reason for the end date',
    example: 'Trial in February, ops review March 3, CFO sign-off by March 15, live before the April cooling rush.',
  },
  {
    key: 'I',
    letter: 'I',
    name: 'Identify pain',
    ask: '“What made you take this call now?”',
    vague: '“Things have been busy.”',
    follow: '“Busy how? What happened last month that you don’t want to happen again, and what did it cost?”',
    pass: 'A specific event, its cost in money or hours, who feels it, and why now',
    example: '41 callbacks in one July week; overtime ran $18,000 over budget; two dispatchers quit.',
  },
  {
    key: 'C',
    letter: 'C',
    name: 'Champion',
    ask: '“Who else wants this fixed, and would you bring them to the next call?”',
    vague: '“I’ll mention it to them.”',
    follow: '“What would help you make the case? Should I draft a one-page summary you can edit and send?”',
    pass: 'An action taken for you inside the company',
    example: 'Priya booked the CFO meeting herself and forwarded our summary to the owner.',
  },
  {
    key: 'P',
    letter: 'P',
    name: 'Paper process',
    extra: true,
    ask: '“Once you say yes, what happens before a signature: legal, security, purchasing?”',
    vague: '“Not sure, legal looks at it.”',
    follow: '“How long did legal take on the last contract this size, and do they use our paper or yours?”',
    pass: 'Named steps with durations, and whose contract template',
    example: 'Their template; legal took three weeks last time; our insurance certificate is needed first.',
  },
  {
    key: 'CO',
    letter: 'C',
    name: 'Competition',
    extra: true,
    ask: '“What else are you considering, including leaving things as they are?”',
    vague: '“We’re looking at a few options.”',
    follow: '“Has this come up before? What did you do then, and who argued for leaving things as they were?”',
    pass: 'Every alternative named, including doing nothing',
    example: 'Staying on spreadsheets, one rival app, or hiring a third dispatcher. The owner leans to the hire.',
  },
]

export const MEDDIC = LETTERS.filter((l) => !l.extra)
