import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'nurse-communication-skills-training',
  title: 'Nurse Communication Skills Training: Four Conversations to Practice, With Scripts and Course Prices',
  seoTitle: 'Nurse Communication Skills Training: Scripts and Prices',
  description:
    'Nurse communication skills training for SBAR calls, handoffs, delegation and speaking up: scripts, study results, course prices and a 12-week drill plan.',
  datePublished: '2026-12-04',
  faqs: [
    {
      q: 'What is nurse communication skills training?',
      a: 'It is practice for the conversations a nurse has with patients and with the care team. On the team side, four matter most: calling a physician about a change (SBAR), handing off to the next nurse (I-PASS), delegating to an aide with a repeat-back, and speaking up about an unsafe order (CUS). Training that changes behavior has nurses say these out loud and get feedback, not only read about them.',
    },
    {
      q: 'What are the four parts of SBAR in nursing?',
      a: 'Situation, Background, Assessment, and Recommendation or Request. You say who you are, which patient and what is happening now, then the history that matters, then what you think is going on, then what you need and by when. AHRQ’s TeamSTEPPS adds a repeat-back of the response so both people leave the call with the same plan.',
    },
    {
      q: 'Does SBAR training for nurses work?',
      a: 'It works best when the training includes practice and follow-up on the unit. A 2021 review of 28 studies in BMJ Open found large gains mostly in classrooms and small to moderate gains in clinical settings. In a 2013 randomized trial with simulated calls, giving nurses an SBAR form on its own did not make their calls more complete.',
    },
    {
      q: 'How much does communication training for nurses cost?',
      a: 'Online courses we read in December 2026 cost $19 to $149: Colibri’s four-hour course at $19, Nurse.com’s half-hour SBAR course at $25, Medbridge’s at $100 and Nurse Decoded’s at $149. Two-day courses in the UK with actors cost £500 to £695. AHRQ publishes the full TeamSTEPPS curriculum on its website.',
    },
    {
      q: 'How do nurses speak up to a doctor about a safety concern?',
      a: 'Use CUS: say you are concerned, then that you are uncomfortable and why, then that it is a safety issue. AHRQ’s two-challenge rule says to voice the concern at least twice. If it is still not resolved, go to your supervisor and up the chain of command. Hold the action that worries you while that happens, following your facility’s policy.',
    },
    {
      q: 'What is the difference between SBAR and I-PASS?',
      a: 'SBAR is short and fits a phone call about one change in one patient. I-PASS is built for a full handoff and adds an action list, a plan for what might happen, and a synthesis where the receiving nurse says it back. A 2025 BMJ Quality & Safety review rated the safety evidence for I-PASS as moderate and for SBAR as low.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 4, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'evidence', label: 'What training changes' },
  { id: 'sbar', label: 'Calling the physician' },
  { id: 'handoff', label: 'Handing off' },
  { id: 'delegation', label: 'Delegating to an aide' },
  { id: 'speaking-up', label: 'Speaking up' },
  { id: 'courses', label: 'Courses and prices' },
  { id: 'plan', label: 'A 12-week unit plan' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 4, 2026.
export const SRC = {
  sbar: 'https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html',
  ipass: 'https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/ipass.html',
  loop: 'https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/loop.html',
  cus: 'https://www.ahrq.gov/teamstepps-program/curriculum/mutual/tools/cus.html',
  twoChallenge: 'https://www.ahrq.gov/teamstepps-program/curriculum/mutual/tools/rule.html',
  teamstepps: 'https://www.ahrq.gov/teamstepps-program/index.html',
  delegation: 'https://www.ncsbn.org/public-files/NGND-PosPaper_06.pdf',
  ipassStudy: 'https://qualitysafety.bmj.com/content/26/12/949',
  handoffReview: 'https://qualitysafety.bmj.com/content/34/10/680',
  fidelity: 'https://doi.org/10.1136/bmjopen-2021-055247',
  phoneTrial: 'https://doi.org/10.1016/s1553-7250(13)39065-5',
  speakUp: 'https://doi.org/10.1016/j.nedt.2023.105831',
  rolePlay: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4134175/',
  nurseCom: 'https://www.nurse.com/ce/sbar-effective-communication-in-healthcare',
  medbridge: 'https://www.medbridge.com/educate/courses/communication-essentials-for-nursing-joy-goldsmith-elaine-wittenberg',
  colibri: 'https://cebroker.com/courses/2742632-communication-and-team-building-practical-strategies-for-clinical-practice-4-contact-hours',
  decoded: 'https://nursedecoded.com/clinical-communication-decoded',
  loros: 'https://loros.co.uk/courses/advanced-communication-skills-training-24feb',
  hospice: 'https://www.st-michaels-hospice.org.uk/how-can-we-help/education/course-calendar/advanced-communication-skills-training-11th-12th-march-2027',
  uea: 'https://www.uea.ac.uk/course/short-course/advanced-communication-skills-training',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
