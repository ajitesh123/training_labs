import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'medical-receptionist-training',
  title: 'Medical Receptionist Training: The Calls Courses Skip, With Scripts and a Two-Week Plan',
  seoTitle: 'Medical Receptionist Training: Scripts and a 2-Week Plan',
  description:
    'Medical receptionist training for the calls courses skip: emergencies before hold, results, family callers, voicemail and fasting instructions, with scripts.',
  datePublished: '2027-01-01',
  faqs: [
    {
      q: 'How long does medical receptionist training take?',
      a: 'Most receptionists learn on the job. The US Bureau of Labor Statistics says most receive short-term on-the-job training lasting a few days up to a month, covering greeting visitors, the telephone and the computer. A practical plan is two weeks: shadowing, scripted role plays, supervised live calls, then sign-off calls.',
    },
    {
      q: 'How much does medical receptionist training cost?',
      a: 'Formal courses run from $188 plus books (Guilford Technical Community College, 205 hours online) to $2,599 (SUNY Jefferson’s CMAA course with textbooks and exam voucher), with Wake Tech’s 18-credit certificate at about $1,368 in-state, all as listed in January 2027. On-the-job training costs mostly wages: two weeks at the May 2025 BLS healthcare median of $19.00 an hour is $1,520 of the new hire’s pay, before the trainer’s time.',
    },
    {
      q: 'Can a medical receptionist give test results over the phone?',
      a: 'A receptionist should not read out or explain results. Interpreting results and giving advice belong to licensed clinicians, and The Doctors Company (October 2024) warns practices not to let staff act outside their scope. The front desk can confirm a result has arrived, say the clinician has it and book a call.',
    },
    {
      q: 'What should a receptionist do if a caller has chest pain?',
      a: 'Stop the booking and give the practice’s approved emergency instruction at once: hang up and call 911. The CDC advises calling 911 immediately for heart attack symptoms such as chest pain, shortness of breath or pain in the jaw, neck, back or arms. Do not put the caller on hold. If they cannot dial, keep them on the line while a colleague calls 911.',
    },
    {
      q: 'What can a receptionist leave on a patient’s voicemail under HIPAA?',
      a: 'HHS says providers may leave messages on answering machines but should limit the information, for example leaving only the practice name and number and what is needed to confirm an appointment, or asking the patient to call back. Leave out test names, results and the reason for the visit.',
    },
    {
      q: 'Do medical receptionists need a certificate?',
      a: 'Usually not. The BLS lists a high school diploma as the typical entry-level education for receptionists. Certificates such as the NHA Certified Medical Administrative Assistant (CMAA) can help a new hire stand out, but the calls in this guide are learned by practice at your own desk.',
    },
  ],
}

export const meta = {
  category: 'Skills Guide',
  date: 'January 1, 2027',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'courses', label: 'Courses and costs' },
  { id: 'emergency', label: 'The emergency question' },
  { id: 'results', label: 'Results calls' },
  { id: 'privacy', label: 'Who may hear what' },
  { id: 'prep', label: 'Prep instructions' },
  { id: 'desk', label: 'At the desk' },
  { id: 'plan', label: 'Two-week plan' },
  { id: 'practice', label: 'How to practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const SRC = {
  bls: 'https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm',
  gtcc: 'https://gtcc.edu/academics/academic-programs/programs/workforce-development-corporate-training/occupational-training/medical-receptionist.php',
  wake: 'https://waketech.edu/programs-courses/credit/credit-programs/medical-office-administration/degrees-programs/c25310p',
  suny: 'https://sunyjefferson.edu/academics/programs/certified-medical-assistant-cmaa-medical-terminology.php',
  gpsa: 'https://gpstaffacademy.com.au/gp-receptionist-certificate',
  ama: 'https://www.amatraining.edu.au/short-courses/medical-reception-course-ama003',
  upskilled: 'http://www.upskilled.edu.au/courses/certificate-in-medical-reception',
  racgp:
    'https://www.racgp.org.au/running-a-practice/practice-standards/standards-5th-edition/standards-for-general-practices-5th-ed/core-standards/core-standard-1/criterion-c1-2-communications',
  cdc: 'https://www.cdc.gov/heart-disease/about/heart-attack.html',
  tdc: 'https://www.thedoctors.com/articles/telephone-triage-and-advice-patient-safety-strategies',
  hhsVoicemail: 'https://www.hhs.gov/hipaa/for-professionals/faq/198/may-health-care-providers-leave-messages/index.html',
  hhsFamily:
    'https://hhs.gov/hipaa/for-professionals/faq/if-a-patients-family-member-calls-a-health-care-provider-does-hipaa-require-proof-of-identify/index.html',
  hhsRelevant:
    'https://www.hhs.gov/hipaa/for-professionals/faq/when-does-hipaa-allow-a-health-care-provider-to-dicuss-information-with-family/index.html',
  hhsSignIn: 'https://www.hhs.gov/hipaa/for-professionals/faq/199/may-health-care-providers-use-sign-in-sheets/index.html',
  verify: 'https://www.ecfr.gov/current/title-45/section-164.514',
  croatia: 'https://www.biochemia-medica.com/en/journal/23/3/10.11613/BM.2013.040/fullArticle',
  zenica: 'https://pubmed.ncbi.nlm.nih.gov/34308617',
  cork: 'https://pubmed.ncbi.nlm.nih.gov/36756992',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// Wages for the training cost figure: BLS OOH receptionists, May 2025.
export const WAGE = {
  healthcareMedian: 19.0,
  top10: 24.01,
}
