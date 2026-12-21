import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'parent-communication-training',
  title: 'Parent Communication Training for School Staff: What Each Role Should Practice',
  seoTitle: 'Parent Communication Training for Teachers and Staff',
  description:
    'Parent communication training by role: what teachers, office staff, aides and principals should say, what never to share, course prices and a monthly plan.',
  datePublished: '2026-12-21',
  faqs: [
    {
      q: 'What is parent communication training?',
      a: 'Parent communication training teaches school staff to run the everyday conversations families have with a school: a call home about missing work, a question at the front desk, a complaint about the bus, an upset parent. Good training covers what to say, what not to share about other students, who owns the answer, and how to close with a name and a time. It works best when staff practice the conversations out loud.',
    },
    {
      q: 'Who in a school needs parent communication training?',
      a: 'Everyone a parent might ask. Teachers make the calls home, but front office staff, aides, coaches, bus drivers and administrators get the first question just as often. Each role needs a different version: the office practices taking a question once and passing it on, teachers practice the three-minute call home, and administrators practice explaining what they can and cannot say about another student.',
    },
    {
      q: 'Does calling or messaging parents help students?',
      a: 'Yes, in randomized studies. In a 2015 study by Matthew Kraft and Todd Rogers, a weekly one-sentence message from teachers cut the share of students who failed to earn summer course credit from 15.8% to 9.3%. In a 2013 study by Kraft and Shaun Dougherty, frequent calls home raised the odds that students completed homework by 40%.',
    },
    {
      q: 'How much does parent communication training cost?',
      a: 'Published prices in December 2026 run from free (Montgomery County Public Schools’ customer service workbook) to $799 for a non-member seat in NSPRA’s four-module customer service track. The Master Teacher’s support staff library is $49 per user a year for one to three users and $25 at 100 or more. Credits for Teachers charges $199 for a three-credit course before university fees.',
    },
    {
      q: 'How should school staff deal with difficult parents?',
      a: 'Slow down, name the feeling, let the parent finish, then restate the problem before offering anything. Offer two choices, be honest about what you cannot decide, and close with who will call and when. If the parent shouts or threatens, staff should be allowed to end the conversation and get an administrator. Write that permission down so nobody has to guess.',
    },
    {
      q: 'What can school staff tell a parent over the phone?',
      a: 'In the US, FERPA does not ban sharing a student’s record by phone, but the school must use reasonable methods to confirm who is calling first. Custodial and noncustodial parents generally have the same rights unless a court order or other legal document says otherwise. Staff should discuss only the caller’s own child, never another student’s name or discipline.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 21, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why-train', label: 'Why train for this' },
  { id: 'by-role', label: 'Who answers what' },
  { id: 'call-home', label: 'The three-minute call' },
  { id: 'front-office', label: 'The front office call' },
  { id: 'privacy', label: 'What staff cannot share' },
  { id: 'upset-parents', label: 'When a parent is upset' },
  { id: 'courses', label: 'Courses and prices' },
  { id: 'plan', label: 'A monthly plan' },
  { id: 'ai-practice', label: 'Practicing with AI' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 21, 2026.
export const SRC = {
  kraftRogers: 'https://www.sciencedirect.com/science/article/pii/S0272775715000497',
  edweek:
    'https://www.edweek.org/leadership/study-teacher-outreach-to-parents-has-under-explored-potential-in-schools/2015/05',
  kraftDougherty: 'https://www.tandfonline.com/doi/full/10.1080/19345747.2012.743636',
  ies: 'https://ies.ed.gov/use-work/evaluations/impact-evaluation-parent-messaging-strategies-student-attendance',
  nafsce: 'https://cdn.ymaws.com/nafsce.org/resource/resmgr/policy/Educator_Preparation_State_P.pdf',
  utah: 'https://www.schools.utah.gov/teachutah/_teachutah/2024%20Educator%20Engagement%20Survey%20Sumary%20Report%20ADA.pdf',
  mcps: 'https://www.montgomeryschoolsmd.org/siteassets/district/askmcps/toolkit/toolkit/customerservice_workbook_web.pdf',
  ferpaPhone: 'https://studentprivacy.ed.gov/faq/may-educational-agency-or-institution-disclose-information-over-phone',
  ferpaDivorce: 'https://studentprivacy.ed.gov/faq/case-divorce-do-both-parents-have-rights-under-ferpa',
  ferpaOthers:
    'https://studentprivacy.ed.gov/faq/may-parents-or-eligible-students-be-provided-access-education-records-contain-information-more',
  masterTeacher: 'https://www.masterteacher.com/products/school-support-staff-online-courses',
  region16: 'https://pfetexas.net/onlinetrainings',
  virversity: 'https://www.virversity.com/course/parent-teacher-communication',
  cft: 'https://creditsforteachers.com/product/communicating-with-parents-families/',
  nspra: 'https://www.nspra.org/Professional-Development/Academy-Programs/NSPRA-Academies/Customer-Service-Track',
  onflo: 'https://www.onflo.com/service-areas/professional-development',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
