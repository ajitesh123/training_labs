import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'medicare-agent-training',
  title: 'Medicare Agent Training for 2027: Certification Costs, the New Call Rules, and How to Practice Them',
  seoTitle: 'Medicare Agent Training 2027: Steps, Costs, Call Rules',
  description:
    'Medicare agent training for 2027: AHIP and NABIP costs and pass marks, the CMS call rules that changed on October 1, 2026, and drills to practice them.',
  datePublished: '2026-12-21',
  faqs: [
    {
      q: 'What training do you need to sell Medicare plans?',
      a: 'You need a state insurance license with health authority, then yearly Medicare training and testing with a score of at least 85%. Most carriers accept AHIP’s Medicare and fraud, waste and abuse course or NABIP’s equivalent. After that, each carrier has its own product certification, and you cannot sell its plans until it marks you ready to sell. None of these steps includes practicing a sales call.',
    },
    {
      q: 'How much does Medicare agent training cost?',
      a: 'In December 2026, AHIP’s 2027 course lists at $175, and many carriers and agencies offer a link that brings it to $125. NABIP’s course is $100 plus a $3 service fee and includes continuing education credits. Carrier product certifications come on top; check whether yours charges. The state license is a separate cost that varies by state.',
    },
    {
      q: 'What score do you need to pass the AHIP or NABIP exam?',
      a: 'AHIP requires 90% on a 50-question final with a two-hour limit, so you can miss five. NABIP requires 85% on its 50-question exam, so you can miss seven, and gives six attempts. The federal rule sets 85% as the floor for all agent testing. Attempts on AHIP depend on the link you use; three is common.',
    },
    {
      q: 'What changed in the Medicare marketing rules for 2027?',
      a: 'For contract year 2027 marketing, which began October 1, 2026, the third-party marketing organization disclaimer must be said before any benefits are discussed instead of in the first minute, and it no longer names State Health Insurance Assistance Programs. The 48-hour wait after a Scope of Appointment is gone. Sales call recordings must be kept six years instead of ten.',
    },
    {
      q: 'Is a Scope of Appointment still required in 2027?',
      a: 'Yes. Only the 48-hour wait was removed. A Scope of Appointment must be agreed and recorded before any personal marketing appointment, including calls the beneficiary makes to you and walk-ins, and it must be in writing for in-person meetings. It is valid for 12 months, and you cannot market a health product outside what it covers.',
    },
    {
      q: 'How do you practice Medicare sales calls?',
      a: 'Practice in short rounds with someone playing a caller who jumps straight to benefits. Score two things apart: must-pass items such as the scope, the disclaimer and the recording, and skill items such as asking about pharmacy, hospital and current coverage. A round fails if one must-pass item is missed. Use invented callers, never real beneficiary information.',
    },
  ],
}

export const meta = {
  category: 'Industry Guide',
  date: 'December 21, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'steps', label: 'Steps and costs' },
  { id: 'exam', label: 'AHIP or NABIP' },
  { id: 'gap', label: 'What the exam misses' },
  { id: 'rules', label: 'What changed Oct 1' },
  { id: 'opening', label: 'Drill 1: the opening' },
  { id: 'needs', label: 'Drill 2: the full list' },
  { id: 'phrases', label: 'Drill 3: risky lines' },
  { id: 'scorecard', label: 'A call scorecard' },
  { id: 'calendar', label: 'What to practice when' },
  { id: 'ai-practice', label: 'Practicing with AI' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 21, 2026.
export const SRC = {
  cmsTraining: 'https://www.cms.gov/files/document/cy2027-agent-broker-training-testing-guidelines-pdf.pdf',
  cmsChanges:
    'https://www.cms.gov/files/document/changes-medicare-advantage-organization-medicare-drug-plan-sponsors-marketing-guidelines.pdf',
  finalRule:
    'https://www.federalregister.gov/documents/2026/04/06/2026-06600/medicare-program-contract-year-2027-and-certain-contract-year-2026-policy-and-technical-changes-to',
  cfrContact: 'https://www.ecfr.gov/current/title-42/section-422.2264',
  cfrDisclaimer: 'https://www.ecfr.gov/current/title-42/section-422.2267',
  cfrAgents: 'https://www.ecfr.gov/current/title-42/section-422.2274',
  ahip: 'https://www.ahip.org/courses/medicare-fraud-waste-and-abuse-training',
  psmDiscount: 'https://www.psmbrokerage.com/blog/ahip-discount',
  nabip: 'https://www.nabiptraining.org/courses/details/27221',
  ritterNabip: 'https://ritterim.com/blog/faqs-about-nabip-medicare-certification/',
  psmGuide: 'https://www.psmbrokerage.com/blog/agent-training-how-to-build-a-successful-medicare-sales-business',
  psmAcademy: 'https://www.psmbrokerage.com/insurance-agent-training/new-insurance-agents',
  ritterKnight: 'https://ritterim.com/knight-school',
  brown: 'https://www.brown.edu/news/2026-05-18/medicare-advantage-brokers',
  medpac: 'https://www.medpac.gov/wp-content/uploads/2026/06/Jun26_Ch2_MedPAC_Report_To_Congress_SEC.pdf',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
