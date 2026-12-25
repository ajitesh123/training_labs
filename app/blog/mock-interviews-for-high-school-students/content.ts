import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'mock-interviews-for-high-school-students',
  title: 'Mock Interviews for High School Students: Questions, Answers Without a Work History, and a Run Sheet',
  seoTitle: 'Mock Interviews for High School Students: A Run Sheet',
  description:
    'How to run mock interviews for high school students: questions by goal, answers for teens with no work history, a 20-minute run sheet, volunteer math and a rubric.',
  datePublished: '2026-12-25',
  faqs: [
    {
      q: 'How long should a mock interview be for a high school student?',
      a: 'About 20 minutes per student works well: 2 minutes to greet, 12 minutes of interview with five or six questions, 4 minutes of feedback and 2 minutes to answer the weakest question again. Published school formats run shorter and longer: Oklahoma CareerTech’s planning template uses 8 minutes per student plus 2 to rotate, Forsyth County schools in Georgia run 10 to 15 minutes, and one Edutopia teacher runs 25.',
    },
    {
      q: 'What questions are asked in a mock interview for high school students?',
      a: 'Tell me about yourself, why do you want this job or program, tell me about a time you worked on a team, tell me about a mistake you made and what you did next, what days and hours can you work, why should we hire you, and what questions do you have for us. Add two questions that match the student’s goal: a first job, a college or scholarship interview, or a career and technical program.',
    },
    {
      q: 'How do high school students answer interview questions with no work experience?',
      a: 'With examples from school, sports, clubs, home and volunteering. A strong answer names one real situation, says what the student did, gives the result and links it to the job in one sentence. “I’m a hard worker” is a claim; “I covered my sister’s pickup from practice every weekday for a year and was never late” is evidence.',
    },
    {
      q: 'How many volunteers do you need for a high school mock interview day?',
      a: 'Divide event minutes by the slot length to get students per volunteer, then divide the number of students by that. With 320 students, 20-minute slots and a four-hour event, each volunteer sees 12 students, so you need 27 interviewers, plus a few spares for no-shows.',
    },
    {
      q: 'How do you score a high school mock interview?',
      a: 'Use a short rubric with anchors volunteers can apply without training: whether each answer had a real example, whether the student linked answers to the job, delivery (eye contact, pace, volume), and whether the student asked a question back. Score each from 1 to 3 and end with one strength, one fix and the question to retry.',
    },
    {
      q: 'What should volunteers not ask in a mock interview?',
      a: 'Anything a real employer should not ask before an offer: questions about disability or health, religion, national origin, family plans or other personal traits unrelated to the job. The EEOC says pre-employment questions should be limited to what is needed to judge whether someone can do the job, and pre-offer disability questions are prohibited. Brief volunteers on this before the first student sits down.',
    },
  ],
}

export const SRC = {
  ori: 'https://orilearning.com/mock-interview-questions-for-high-school-students',
  careerClutch: 'https://careerclutch.ai/resources/mock-interviews-at-scale.html',
  okTemplate:
    'https://oklahoma.gov/content/dam/ok/en/careertech/educators/counseling-and-career-development/events-and-training/fco-presentations/mock-interview-planning-template.pdf',
  forsyth:
    'https://www.forsyth.k12.ga.us/district-services/community-engagement-lifelong-education/new-college-career/mock-interviews',
  edutopia: 'https://www.edutopia.org/article/preparing-high-school-seniors-for-job-hunting',
  bls: 'https://www.bls.gov/news.release/archives/youth_08212025.htm',
  dol1415: 'https://www.dol.gov/agencies/whd/youthrules/young-workers/non-ag-14-15',
  youthGov: 'https://youth.gov/youth-topics/youth-employment/rules-and-regulations-youth-employment',
  eeoc: 'https://www.eeoc.gov/prohibited-employment-policiespractices',
  vitRct: 'https://journals.sagepub.com/eprint/ZVZJMAYVEAQAKXEIU9IQ/full',
  dose: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11232528',
  texasPreEts: 'https://spedsupport.tea.texas.gov/resource-library/pre-employment-transition-services',
  ttPlatforms: 'https://www.toughtongueai.com/blog/best-ai-mock-interview-platforms-2026/',
  ttai: 'https://www.toughtongueai.com/pricing/',
  app: 'https://app.toughtongueai.com',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// Volunteer planner defaults: example inputs, not a benchmark.
export const plan = {
  students: 320,
  slotMinutes: 20,
  eventHours: 4,
}

export const meta = {
  category: 'Training Guide',
  date: 'December 25, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why-practice', label: 'Why one mock is not enough' },
  { id: 'questions', label: 'Questions by goal' },
  { id: 'no-work-history', label: 'Answers without a job' },
  { id: 'availability', label: 'The hours question' },
  { id: 'run-sheet', label: 'A 20-minute run sheet' },
  { id: 'volunteers', label: 'How many volunteers' },
  { id: 'rubric', label: 'A rubric volunteers can use' },
  { id: 'practice', label: 'Practice between events' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]
