import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'mock-interviews-for-college-students',
  title: 'Mock Interviews for College Students: A Career Center Playbook With Questions, a Rubric and the Capacity Math',
  seoTitle: 'Mock Interviews for College Students: A Playbook',
  description:
    'Run mock interviews for college students when one staff member serves 1,889: a 45-minute format, questions by year, an anchored rubric and a semester plan.',
  datePublished: '2026-12-03',
  faqs: [
    {
      q: 'What is a mock interview for college students?',
      a: 'A practice job, internship or graduate school interview run by a career counselor, a trained peer, an alumni volunteer or software, followed by feedback. The student answers real questions for a real role, gets scored on a few criteria, and ideally answers the weakest question again before leaving.',
    },
    {
      q: 'How long should a mock interview be?',
      a: 'About 45 minutes. NACE suggests 20 to 25 minutes of interview followed by feedback. Campus formats vary: the University of Illinois runs 60-minute sessions and Penn State runs 30 to 60 minutes depending on the type. Whatever the length, leave time for the student to retry one answer.',
    },
    {
      q: 'What questions are asked in a mock interview for college students?',
      a: 'Usually “Tell me about yourself,” a walk-through of a project or job on the resume, one or two behavioral questions such as a time you worked through a disagreement or missed a deadline, “Why this role or company,” and a chance for the student to ask questions. Final-year and graduate school mocks add role-specific or program-specific questions.',
    },
    {
      q: 'How do you score a mock interview?',
      a: 'Use a short rubric with anchors so every interviewer scores the same way: answer structure, evidence and specifics, fit and research, and delivery, each from 1 to 4. NACE’s practitioners also suggest a simple readiness mark at the end: ready, almost ready or not ready for real interviews.',
    },
    {
      q: 'How many mock interviews should a student do?',
      a: 'At least two: one to find the gaps and one to check that the fix worked. Many career centers cannot offer that; Illinois limits students to one mock interview per semester. Extra rounds can come from trained peers, alumni volunteers or AI interviewers, with staff time saved for the round that decides readiness.',
    },
    {
      q: 'Can AI run mock interviews for students?',
      a: 'It can run the practice rounds. NACE’s 2025 quick poll found 76% of career centers use AI as an assistive tool with students, and interview preparation is one of the leading uses. AI is good at repetition and follow-up questions at any hour; a counselor or alumni volunteer is still better at judging fit and coaching the student on what to fix next.',
    },
  ],
}

export const SRC = {
  naceStudent: 'https://cdn.uconnectlabs.com/wp-content/uploads/sites/255/2024/11/2024-nace-student-survey-four-year.pdf',
  iheStudentVoice: 'https://www.insidehighered.com/news/student-success/life-after-college/2023/11/30/survey-what-college-students-want-career',
  iheMock: 'https://www.insidehighered.com/news/student-success/life-after-college/2024/05/08/best-practices-college-student-interview',
  naceMock: 'https://www.naceweb.org/career-development/best-practices/preparing-students-for-setting-up-mock-interviews',
  naceBench:
    'https://www.naceweb.org/docs/default-source/default-document-library/2025/publication/executive-summary/2025-nace-career-services-benchmarks-report-executive-summary.pdf',
  pell: 'https://files.eric.ed.gov/fulltext/ED681203.pdf',
  naceAi: 'https://www.naceweb.org/career-development/trends-and-predictions/nace-quick-poll-use-of-ai-by-career-centers-to-help-students-is-growing',
  illinois: 'https://careercenter.illinois.edu/services/mockinterview',
  psu: 'https://studentaffairs.psu.edu/mock-interview',
  barker: 'https://www.tandfonline.com/doi/full/10.1080/01608061.2019.1632240',
  stocco: 'https://onlinelibrary.wiley.com/doi/10.1002/jaba.385',
  nursing: 'https://pubmed.ncbi.nlm.nih.gov/37561904',
  ttPlatforms: 'https://www.toughtongueai.com/blog/best-ai-mock-interview-platforms-2026/',
  ttai: 'https://www.toughtongueai.com/pricing/',
  app: 'https://app.toughtongueai.com',
}

// Capacity defaults. Ratio: NACE 2024-25 benchmarks via the Pell Institute (2026).
// Length: NACE practitioners' suggested 45-minute mock. The rest are example inputs.
export const capacity = {
  studentsPerStaff: 1889,
  minutesPerMock: 45,
  hoursPerWeek: 10,
  weeksPerYear: 30,
}

export const meta = {
  category: 'Training Guide',
  date: 'December 3, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'the-gap', label: 'Why most students skip it' },
  { id: 'capacity', label: 'The capacity math' },
  { id: 'format', label: 'A 45-minute format' },
  { id: 'questions', label: 'Questions by year' },
  { id: 'rubric', label: 'A scoring rubric' },
  { id: 'feedback', label: 'Feedback that sticks' },
  { id: 'interviewers', label: 'Who plays the interviewer' },
  { id: 'semester-plan', label: 'A semester plan' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]
