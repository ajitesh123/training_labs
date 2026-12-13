import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'recruiter-training-program',
  title: 'Recruiter Training Program: Five Conversations to Practice, the Questions You Cannot Ask, and a Six-Week Plan',
  seoTitle: 'Recruiter Training Program: A Six-Week Plan With Scripts',
  description:
    'Build a recruiter training program around five conversations: intake, first call, screen, offer and counteroffer. Scripts, illegal questions and course prices.',
  datePublished: '2026-12-13',
  faqs: [
    {
      q: 'What should a recruiter training program include?',
      a: 'Five conversations, practiced out loud: the intake meeting with the hiring manager, the first call to a candidate, the phone screen, the offer, and the call after a counteroffer. Around them, teach search technique, your applicant tracking system, and the questions a recruiter should not ask. Give every conversation a pass mark, so a manager can say when a new recruiter is ready to run it alone.',
    },
    {
      q: 'How long does it take to train a recruiter?',
      a: 'A recruiting leader writing for SHRM puts it at about four to six weeks to get a recruiter working: finding people and making placements. It depends on the roles, the tools and how much sourcing you expect. The plan on this page takes six weeks. The new recruiter makes candidate calls from week two, runs a supervised intake meeting in week four and owns one job from start to finish in week six.',
    },
    {
      q: 'How much does recruiter training cost?',
      a: 'Published prices in December 2026 run from $399 for HRCI’s talent acquisition certificate to $2,495 for AIRS Recruiter Academy Premium. In between, AIRS’s single Professional Recruiter Certification is $995, SourceCon Academy is $995 a year and AIHR’s sourcing and recruitment certificate is $1,125. ADP’s entry-level recruiter certificate on Coursera is free to start. Your own program costs mostly time: a manager’s hours for practice and review.',
    },
    {
      q: 'Is a recruiter certification worth it?',
      a: 'It is worth it for structure, vocabulary and search technique, especially if you are training yourself or have no experienced recruiter to learn from. It is worth less as proof that someone can run the conversations, because the ones we list end in an exam, a project or a badge rather than a scored call. If you pay for one, pair it with weekly practice on intake meetings and offers.',
    },
    {
      q: 'What questions can a recruiter not ask a candidate?',
      a: 'In the US, stay away from marital status, children, pregnancy, religion, citizenship, disability and health before an offer. The EEOC warns that several of these can be seen as evidence of intent to discriminate. Do not ask what someone earns now in states that ban it, including California and New York. Ask about the job instead: the schedule, the tasks, the pay they expect.',
    },
    {
      q: 'How is agency recruiter training different from in-house training?',
      a: 'Agency recruiters also sell. They win the client, agree the fee, and often call people who are not looking. Add client prospecting and fee conversations to the plan, and train candidate calls harder. In-house recruiters work with the same managers for years, so spend the extra time on intake meetings, interviewer training and telling a manager that a brief is not realistic.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 13, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'five-conversations', label: 'The five conversations' },
  { id: 'intake', label: 'The intake meeting' },
  { id: 'first-call', label: 'The first call' },
  { id: 'screen', label: 'The phone screen' },
  { id: 'questions', label: 'Questions you cannot ask' },
  { id: 'offer', label: 'Offer and counteroffer' },
  { id: 'plan', label: 'Six-week plan' },
  { id: 'courses', label: 'Courses and prices' },
  { id: 'practice-tools', label: 'Practice tools' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 13, 2026.
export const SRC = {
  gartner:
    'https://www.gartner.com/en/newsroom/press-releases/2026-06-18-gartner-hr-research-finds-48-percent-of-candidates-accepted-job-offers',
  cvLibrary:
    'https://www.cv-library.co.uk/recruitment-insight/candidate-behaviour-barometer-2026-the-recruitment-trust-gap',
  sackett: 'https://psycnet.apa.org/record/2022-17327-001',
  shrm: 'https://www.shrm.org/mena/topics-tools/news/talent-acquisition/viewpoint-how-to-build-successful-training-program-recruiters',
  eeocFamily: 'https://www.eeoc.gov/pre-employment-inquiries-and-marital-status-or-number-children',
  eeocReligion: 'https://www.eeoc.gov/pre-employment-inquiries-and-religious-affiliation-or-beliefs',
  eeocCitizen: 'https://www.eeoc.gov/pre-employment-inquiries-and-citizenship',
  eeocHealth: 'https://www.eeoc.gov/pre-employment-inquiries-and-disability',
  california: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=432.3',
  newYork: 'https://www.nysenate.gov/legislation/laws/LAB/194-A',
  euPay: 'https://commission.europa.eu/document/download/828ecf2a-e13d-4346-bdca-7eccbbfe28d3_en',
  ohio: 'https://civ.ohio.gov/decisions-and-publications/informational-brochures/7-questioning-applicants',
  aihr: 'https://www.aihr.com/courses/sourcing-recruitment-certification/',
  airsPrc: 'https://airsdirectory.com/products/professional-recruiter-training-certification-prc',
  airsAcademy: 'https://airsdirectory.com/products/recruiter-academy-airs-training',
  sourcecon: 'https://www.eremedia.com/training',
  hrci: 'https://shop.hrci.org/hrci-pro-talent-acquisition/',
  socialTalent: 'https://www.socialtalent.com/pricing',
  coursera: 'https://www.coursera.org/professional-certificates/adp-airs-entry-level-recruiter',
  asa: 'https://americanstaffing.net/education-certification/certification-pricing/',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export type Call = { name: string; who: string; leave: string }

export const CALLS: Call[] = [
  { name: 'Intake', who: 'The hiring manager', leave: 'Three must-haves, each with proof' },
  { name: 'First call', who: 'Someone not looking', leave: 'Their reason to move, in their words' },
  { name: 'Screen', who: 'An interested candidate', leave: 'Evidence for every must-have' },
  { name: 'Offer', who: 'Your finalist', leave: 'A yes to terms they already knew' },
  { name: 'Counteroffer', who: 'A finalist who wobbles', leave: 'A real yes, or an early no' },
]

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
