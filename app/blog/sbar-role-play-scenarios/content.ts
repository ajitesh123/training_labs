import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'sbar-role-play-scenarios',
  title: 'SBAR Role Play Scenarios: 10 Nurse-to-Doctor Calls With the Physician’s Lines and Pass Marks',
  seoTitle: 'SBAR Role Play Scenarios: 10 Calls With Pass Marks',
  description:
    'Ten SBAR role play scenarios for nurses and nursing students, each with the physician’s script, the fact that is easy to skip, pass marks and a 20-minute format.',
  datePublished: '2026-12-25',
  faqs: [
    {
      q: 'What is an SBAR role play?',
      a: 'A practice phone call in which one person plays the nurse and gives a report in SBAR order (situation, background, assessment, recommendation or request), a second plays the physician from a scripted card, and a third observes and scores. It differs from reading a model SBAR aloud because the physician pushes back and only reacts to what the nurse actually says.',
    },
    {
      q: 'What are good SBAR practice scenarios for nursing students?',
      a: 'Common reasons nurses call a physician: new confusion after surgery, low urine output, a rising early warning score at night, high blood sugar in a patient who is not eating, chest pain on a medical ward, a fall with a head strike, a critical lab result, uncontrolled pain, a family member who says the patient is not himself, and a verbal order that does not match the chart. Each works best with one fact that is easy to leave out.',
    },
    {
      q: 'How do you score an SBAR role play?',
      a: 'With five pass marks the observer can hear: the first sentence names the caller, unit, patient and problem; the background includes a baseline to compare against; the nurse says what they think is happening; the request names an action and a time; and the nurse reads back any order. Add the one fact the scenario hides as a sixth check.',
    },
    {
      q: 'What should the physician say in an SBAR role play?',
      a: 'Give the physician a card with a first reply, one pushback such as “Can it wait until morning?”, and the order they will give if the nurse never mentions the hidden fact. Tell them not to ask for missing information. In a 2013 simulated trial, physicians drew out missing background in only a minority of calls, so a helpful physician makes the practice too easy.',
    },
    {
      q: 'How long should an SBAR role play take?',
      a: 'About 20 minutes for a group of three: a 2-minute briefing, then three rounds of 6 minutes, each with 1 minute to read the card, a call of up to 3 minutes and 2 minutes of debrief. Everyone plays the nurse once. A group of four adds a round and a second observer who times the first sentence.',
    },
    {
      q: 'Does SBAR training work?',
      a: 'In simulated calls, often. In a 2009 randomized study, a 40-minute ISBAR session raised the information in medical students’ telephone referrals from 10.2 to 17.4 items. A 2023 review of 12 studies of SBAR simulation for nursing students found clearer communication in six. A 2021 review found larger gains in classrooms than at the bedside, which is why practice under pushback matters.',
    },
  ],
}

export const SRC = {
  ahrqSbar: 'https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html',
  checkBack: 'https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/checkback.html',
  ihi: 'https://www.ihi.org/sites/default/files/SafetyToolkit_SBAR.pdf',
  marshall: 'https://qualitysafety.bmj.com/content/18/2/137',
  cunningham: 'https://academic.oup.com/pmj/article/88/1045/619/6986778',
  phoneTrial: 'https://www.sciencedirect.com/science/article/pii/S1553725013390655',
  review2023: 'https://link.springer.com/article/10.1186/s12909-023-04495-8',
  fidelity: 'https://bmjopen.bmj.com/content/11/12/e055247',
  retention: 'https://bmcmededuc.biomedcentral.com/articles/10.1186/1472-6920-12-38',
  vr: 'https://bmcmededuc.biomedcentral.com/articles/10.1186/s12909-023-04966-y',
  uhn: 'https://www.uhn.ca/TorontoRehab/Education/SBAR/Documents/SBAR_Toolkit.pdf',
  wahero: 'https://waherohealthinstitute.com/blog-sbar-examples-nursing-8-scenarios.html',
  nursingCom: 'https://academy.nursing.com/lesson/sbar-practice-scenarios',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

export const meta = {
  category: 'Skills Guide',
  date: 'December 25, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why-scripts-fail', label: 'Why model scripts are not enough' },
  { id: 'session', label: 'A 20-minute session' },
  { id: 'scenarios', label: 'The 10 scenarios' },
  { id: 'physician-card', label: 'Writing the physician’s card' },
  { id: 'scoring', label: 'Five pass marks' },
  { id: 'variations', label: 'Variations and solo practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]
