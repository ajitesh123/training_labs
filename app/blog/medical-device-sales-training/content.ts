import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'medical-device-sales-training',
  title: 'Medical Device Sales Training: What You Can Do in the Operating Room, What the Committee Asks, and a 90-Day Practice Plan',
  seoTitle: 'Medical Device Sales Training: Costs, OR Rules, Practice',
  description:
    'Medical device sales training costs $499 to $19,495, and most of it skips the hard part. What a rep may do in the OR, the committee math and a 90-day plan.',
  datePublished: '2026-12-14',
  faqs: [
    {
      q: 'What is medical device sales training?',
      a: 'Medical device sales training prepares a rep to sell and support devices in hospitals and clinics. It covers anatomy and procedures, the product, operating room conduct, the rules on what can be claimed, and the conversations with surgeons, nurses, value analysis committees and supply chain. Career courses teach people who want a first job. Employer training teaches a specific product line to reps already hired.',
    },
    {
      q: 'How much does medical device sales training cost?',
      a: 'In December 2026, CourseCareers lists its self-paced course at $499. Medical Sales Academy lists $997, or $1,997 with its practice simulator. Medical Sales College lists $9,850 for an online biologics program, $14,495 for a mostly online orthopedic program and $19,495 for its campus program. If a device company hires you, it normally trains you on its own products.',
    },
    {
      q: 'Can medical device reps touch anything in the operating room?',
      a: 'Not the patient and not the sterile field. The American College of Surgeons says industry representatives should not scrub in or have direct patient contact. AORN, the perioperative nurses association, says they should not take part in sterile field activities, including opening sterile supplies. Many reps point to instruments with a laser pointer instead. Hospital policy decides the details, so read it before your first case.',
    },
    {
      q: 'What do you need before you can enter an operating room as a rep?',
      a: 'Expect to show training in patient privacy, aseptic technique, blood-borne pathogens and fire and electrical safety, along with a background check from your company, health records and a photo badge. The surgeon has to approve the visit, and the patient should be told you will be there. Each hospital sets its own list, usually through a vendor credentialing system.',
    },
    {
      q: 'What should a device rep say when a surgeon asks about an off-label use?',
      a: 'Say that the device is not cleared for that use, do not advise on it, and offer to pass the exact question to your medical affairs team. FDA’s 2011 draft guidance says sales staff should have no input on the content of answers to unsolicited off-label questions. Guidance finalized in January 2025 gives companies more room to share scientific information, with specialized training, so follow your company’s policy.',
    },
    {
      q: 'Can you get into medical device sales without a training program?',
      a: 'Yes. Medical Sales College itself tells people who already have business-to-business sales or clinical experience to apply for jobs first. Associate roles, where you cover cases with an experienced rep, are a common way in. If you have neither background, start with a low-cost course for the vocabulary, and spend the rest of your effort on practice conversations and on meeting local reps.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 14, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'cost', label: 'Programs and prices' },
  { id: 'door', label: 'Getting through the door' },
  { id: 'or-rules', label: 'What you can do in the OR' },
  { id: 'off-label', label: 'The off-label question' },
  { id: 'committee', label: 'The committee' },
  { id: 'math', label: 'The math they will check' },
  { id: 'conversations', label: 'Five conversations' },
  { id: 'plan', label: '90-day plan' },
  { id: 'practice-tools', label: 'Practice tools' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 14, 2026.
export const SRC = {
  msc: 'https://medicalsalescollege.com/',
  courseCareers: 'https://coursecareers.com/purchase/medical-device-sales',
  msa: 'https://medicalsalesacademy.com/medical-sales-training/',
  hida: 'https://www.hida.org/ams',
  bls: 'https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm',
  acs: 'https://www.facs.org/about-acs/statements/health-care-industry-representatives-in-the-operating-room/',
  aorn: 'https://www.aorn.org/docs/default-source/guidelines-resources/position-statements/personnel-staffing/posstat-hcir-042226.pdf',
  plos: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4972437',
  paReports: 'https://patientsafety.pa.gov/ADVISORIES/Pages/200603_13.aspx',
  fda2011: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/responding-unsolicited-requests-label-information-about-prescription-drugs-and-medical-devices',
  fda2025: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/communications-firms-health-care-providers-regarding-scientific-information-unapproved-uses',
  uams: 'https://supplychain.uams.edu/value-analysis/product-request/',
  advisory: 'https://www.advisory.com/topics/life-sciences/2021/05/how-value-analysis-committees-work',
  orCost: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5875376/',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// Cost of one operating room minute, inpatient. Childers and Maggard-Gibbons, 2018 (California, FY2014).
export const OR_MINUTE = { allIn: 37.45, direct: 20.4 }

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
