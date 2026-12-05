import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'collections-agent-training',
  title: 'Collections Agent Training: An Eight-Step Call, the Rules Agents Must Say Out Loud, and a Four-Week Practice Plan',
  seoTitle: 'Collections Agent Training: Call Model, Rules, Practice',
  description:
    'Collections agent training for live calls: an eight-step call model, US and India calling rules, hardship and dispute replies, prices and a practice plan.',
  datePublished: '2026-12-05',
  faqs: [
    {
      q: 'What should collections agent training cover?',
      a: 'Three layers. The rules for your market (the FDCPA and Regulation F in the US, the RBI recovery directions in India). A call model, such as ACA International’s eight checkpoints from verifying the consumer to closing the call. And the hard moments: hardship, disputes, requests to stop calling and calls answered by the wrong person. Agents should practice each one out loud and be scored on recordings, not only pass a quiz.',
    },
    {
      q: 'What is the 7-in-7 rule in debt collection?',
      a: 'Under Regulation F (12 CFR 1006.14), a debt collector is presumed to comply with the limit on repeated calls if it calls a person about a particular debt no more than seven times within seven consecutive days, and does not call within seven days after having a telephone conversation with that person about the debt. The day of the conversation counts as the first day. It is a presumption, so calls under the limit can still be harassment if the intent is to annoy.',
    },
    {
      q: 'What is the mini-Miranda in debt collection?',
      a: 'It is the disclosure required by 12 CFR 1006.18(e). In the first communication with a consumer, a collector must say that it is attempting to collect a debt and that any information obtained will be used for that purpose. In every later communication it must say that the communication is from a debt collector. The disclosure has to be in the same language as the rest of the conversation.',
    },
    {
      q: 'What hours can debt collectors call?',
      a: 'In the US, Regulation F treats calls before 8:00 a.m. or after 9:00 p.m. at the consumer’s local time as inconvenient unless the collector knows otherwise. In India, RBI directions that take effect on January 1, 2027 allow recovery agents to call or visit only between 08:00 and 19:00 hours, unless the borrower has asked for or authorised another time.',
    },
    {
      q: 'Do collections agents need a certification?',
      a: 'In India, yes: RBI requires recovery agents engaged through recovery agencies to hold the IIBF Debt Recovery Agent certificate, which needs 50 hours of training for graduates or 100 hours for undergraduates before the exam. In the US, designations from ACA International and RMAI are voluntary for most frontline collectors, though RMAI requires its CRCP of the chief compliance officer at a certified business.',
    },
    {
      q: 'How do you practice collection calls?',
      a: 'Give each new agent short, scored practice calls on the moments that go wrong: the disclosure, the pause after asking for payment, a hardship story, a dispute and a request to stop calling. Score every call on the same checklist, require the compliance items every time, and move agents to live accounts only after they clear a pass mark on recorded practice.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 5, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'what-to-learn', label: 'What agents need to learn' },
  { id: 'call-model', label: 'The eight-step call' },
  { id: 'hard-moments', label: 'Hardship, disputes, stop requests' },
  { id: 'us-rules', label: 'US calling rules' },
  { id: 'india-rules', label: 'India’s 2027 rules' },
  { id: 'courses', label: 'Courses and prices' },
  { id: 'practice-plan', label: 'A four-week practice plan' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 5, 2026.
export const SRC = {
  bls: 'https://www.bls.gov/ooh/office-and-administrative-support/bill-and-account-collectors.htm',
  cfpbAnnual: 'https://files-prod.consumerfinance.gov/f/documents/cfpb_2025-cr-annual-report_2026-03.pdf',
  fdcpaReport: 'https://files.consumerfinance.gov/f/documents/cfpb_fdcpa-2025-annual-report_2025-11.pdf',
  answered: 'https://answeredlaw.com/research/cfpb-debt-collection-complaints',
  regFreq: 'https://www.ecfr.gov/current/title-12/chapter-X/part-1006/subpart-B/section-1006.14',
  regTimes: 'https://www.ecfr.gov/current/title-12/chapter-X/part-1006/subpart-B/section-1006.6',
  regDisclose: 'https://www.ecfr.gov/current/title-12/chapter-X/part-1006/subpart-B/section-1006.18',
  acaSkills:
    'https://me.acainternational.org/shop/training-zone/search-training-zone-library/course-details?pa_educationitemid=4b7a8f4d-49e9-eb11-bacb-002248042279&productid=18246a1c-b826-ec11-b6e5-0022480ac219',
  acaIntro:
    'https://me.acainternational.org/shop/training-zone/search-training-zone-library/course-details?pa_educationitemid=b48c7a84-6637-f111-88b4-6045bd07452e&productid=9a1bf45d-6637-f111-88b4-6045bd07452e',
  acaCompliance:
    'https://me.acainternational.org/shop/training-zone/search-training-zone-library/course-details?pa_educationitemid=3daafec2-a910-f011-9989-0022480a8194&productid=43288955-a710-f011-9989-0022480a8194',
  rmai: 'https://rmaintl.org/certification-education/individual-certification-crcp/',
  iibfRules: 'https://www.iibf.org.in/documents/RulesSyllabus/2024/DRA_Rev_030424.pdf',
  iibfFaq: 'https://iibf.org.in/documents/FAQ_DRA_Training_Institutes.pdf',
  rbi2027: 'https://rbidocs.rbi.org.in/rdocs/notification/PDFs/NT230A919C5A725694DD78C1C3640B455C4E9.PDF',
  sonex: 'https://www.sonexlabs.com/blog/rbi-recovery-directions',
  bridgeforce:
    'https://bridgeforce.com/insights/successfully-transform-your-phone-channel-collections-training-for-remote-agents',
  kaizen: 'https://www.kaizen-payments.com/blog/debt-collection-agent-training-program',
  arum: 'https://www.arum-global.com/services/collections-training-courses',
  rbCompliance: 'http://rbcompliance.thinkific.com/courses/fca-debt-collection-online-course-2026',
  openElms: 'https://openelms.com/lessons/debt-collector/',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
