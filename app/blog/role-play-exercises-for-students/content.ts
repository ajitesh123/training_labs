import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'role-play-exercises-for-students',
  title: 'Role Play Exercises for Students: 12 Role Cards, and How to Run Them So Everyone Talks',
  seoTitle: 'Role Play Exercises for Students: 12 With Role Cards',
  description:
    'Role play exercises for students: 12 role cards for middle school, high school and college, a trio rotation so everyone speaks, and a pass mark for each one.',
  datePublished: '2026-12-19',
  faqs: [
    {
      q: 'What are some good role play exercises for students?',
      a: 'Pick everyday conversations students find hard: asking a teacher for help, saying no to a friend, apologizing, asking for an extension, calling a business, going to office hours, and asking for a recommendation letter. Give each student a role card with a goal the other person does not know, and a short pass mark an observer can tick.',
    },
    {
      q: 'How do you run a role play activity in the classroom?',
      a: 'Brief the situation in one minute, hand out separate role cards, and put students in threes: speaker, partner and observer. Play for three to five minutes, debrief for two or three, then rotate so everyone takes each role. If a scene stalls, ask the speaker what they would change and replay that moment.',
    },
    {
      q: 'How long should a student role play exercise be?',
      a: 'Three to five minutes of action is enough for one exercise. A guide from the Academy of Communication in Healthcare recommends that time limit, and short rounds let every student play. In a 50-minute period, after ten minutes for briefing and wrap-up, you can run about five rounds of play and debrief.',
    },
    {
      q: 'How do you stop students laughing or freezing during role play?',
      a: 'Use small groups instead of performing in front of the class, give each role a clear goal, and say up front that mistakes are the point. If a scene falls apart, call a time-out, ask the speaker what they were trying to say, and let them replay just that line.',
    },
    {
      q: 'How do you assess a role play exercise?',
      a: 'Write three or four observable things on a pass mark, such as names the problem in one sentence and asks for a specific next step. The observer ticks what they heard. Grade the second attempt, after a rewind, and grade participation separately from skill so nervous students are not punished for trying.',
    },
    {
      q: 'Do role play exercises improve communication skills?',
      a: 'The best evidence comes from medical education. A 2020 systematic review of 22 studies in Simulation in Healthcare found that peer role-play, where students take turns playing both sides, improves communication skills about as well as other simulation methods, and two studies found it cheaper than paid actors. Results depend on preparation, clear roles and a debrief.',
    },
  ],
}

export const meta = {
  category: 'Teaching Guide',
  date: 'December 19, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why', label: 'Why practice talking' },
  { id: 'role-cards', label: 'Role cards, not scripts' },
  { id: 'middle-school', label: 'Middle school exercises' },
  { id: 'high-school', label: 'High school exercises' },
  { id: 'college', label: 'College exercises' },
  { id: 'run-it', label: 'Run it so everyone talks' },
  { id: 'debrief', label: 'Debrief and rewind' },
  { id: 'grade', label: 'How to grade it' },
  { id: 'at-home', label: 'Practice at home' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 19, 2026.
export const SRC = {
  nace: 'https://naceweb.org/career-readiness/competencies/recruiters-and-students-have-differing-perceptions-of-new-grad-proficiency-in-competencies',
  yougov: 'https://yougov.com/en-gb/articles/54114-mythbusting-claims-about-gen-z-and-their-phone-habits',
  bbc: 'https://www.bbc.co.uk/news/articles/cgm9klmzpjeo',
  murdoch: 'https://theconversation.com/young-people-hate-making-phone-calls-could-it-be-hurting-their-careers-232167',
  gelis: 'https://journals.lww.com/simulationinhealthcare/fulltext/2020/04000/Peer_Role_Play_for_Training_Communication_Skills.7.aspx',
  aach: 'https://achonline.org/wp-content/uploads/2024/04/Foolproof-Guide-to-Running-Role-Plays.pdf',
  cde: 'https://sitesed.cde.state.co.us/pluginfile.php/21029/mod_resource/content/1/Scipted%20Role%20Play%20Examples.pdf',
  nokidding: 'https://englishnokidding.com/free/esl-role-play-scenarios',
  ecu: 'https://stepp.ecu.edu/wp-content/pv-uploads/sites/315/M7L1-Communication-Role-Play-Scenarios.pdf',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// Rounds in the run-it figures: minutes of play, debrief, and fixed briefing plus wrap-up.
export const ROUND = { play: 4, debrief: 3, overhead: 10 }
