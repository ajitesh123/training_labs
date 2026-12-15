import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'clinical-communication-skills-training',
  title: 'Clinical Communication Skills Training for Frontline Staff: Five Moments Around a Test, and the Words for Each',
  seoTitle: 'Clinical Communication Skills Training: Words and Drills',
  description:
    'Clinical communication skills training for the people who run the test: wording for fasting, ID checks, needles and results, with trial data and prices.',
  datePublished: '2026-12-15',
  faqs: [
    {
      q: 'What is clinical communication skills training?',
      a: 'Clinical communication skills training teaches healthcare staff what to say and how to check it was understood. Most courses are written for doctors and nurses. For phlebotomists, imaging technologists, medical assistants and clinic front desks, the useful version covers five moments around a test: preparing the patient, confirming who they are, the words before a needle or scan, the question “what did you see?”, and passing on an urgent result.',
    },
    {
      q: 'Does communication training for frontline clinical staff work?',
      a: 'There is some good evidence. In a randomized trial at six outpatient MRI sites, the three trained sites kept their scanners 83% to 85% full while the untrained sites fell from 77% to 65%, and patient satisfaction rose at trained sites and fell at the others. It was one hospital system, and the company that sells the method ran the training. Another MRI study found that one key behavior faded within six months, so plan follow-up.',
    },
    {
      q: 'What should a phlebotomist say before the needle goes in?',
      a: 'Say what you are doing, not how much it will hurt: “I’m putting the band on now. Many people notice the arm feels heavy. Ready?” In a trial of 101 patients, six of 49 who were warned of a “sharp scratch” cried out, and none of the 52 who heard neutral wording did, although average pain scores were the same. If someone asks whether it hurts, answer honestly and ask what has helped before.',
    },
    {
      q: 'What can a technologist say when a patient asks for their results?',
      a: 'Say who reads the images, when the report will arrive and where, and then ask what they are worried about. For example: “I take the pictures and a radiologist reads them. The report usually reaches your portal by Thursday, sometimes before your doctor calls. Is there something you’re worried it might be?” In the US, sonographer standards send diagnostic questions to the physician. UK guidelines let sonographers discuss findings within local rules, so check yours.',
    },
    {
      q: 'How much do clinical communication courses cost?',
      a: 'Online courses for frontline staff that we read in December 2026 cost from $12.88 for one hour at RCI to $277 for a 60-minute recording at Training Leader. AMT charges $20 and Contra Costa Medical Career College $29.99 for phlebotomists, and the Weitzman Institute charges $225 for nine hours aimed at medical assistants. These are courses to read or watch, so add your own practice.',
    },
    {
      q: 'How do you train clinic staff in communication without closing the clinic?',
      a: 'Use ten minutes at the start of a shift, once a week, with one moment each week. Two people say the lines out loud while a third ticks a short checklist, then they swap. Start by watching ten real patients and recording four yes or no items, and repeat the count after five weeks, three months and six months, because the gains tend to fade.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 15, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'evidence', label: 'Does it work?' },
  { id: 'prepare', label: '1. Preparing the patient' },
  { id: 'identify', label: '2. Who is this?' },
  { id: 'needle', label: '3. Before the needle' },
  { id: 'results', label: '4. “What did you see?”' },
  { id: 'urgent', label: '5. The urgent call' },
  { id: 'courses', label: 'Courses and prices' },
  { id: 'plan', label: 'Five-week plan' },
  { id: 'practice-tools', label: 'Practice tools' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 15, 2026.
export const SRC = {
  irish: 'https://www.sciencedirect.com/science/article/pii/S1939865424001681',
  mriTrial: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5604243/',
  mriAnxiety: 'https://www.sciencedirect.com/science/article/pii/S0738399119303192',
  sonoCoaching: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11563489/',
  zenica: 'https://medicinskiglasnik.ba/article/323/galley/318/download',
  croatia: 'https://www.biochemia-medica.com/en/journal/23/3/10.11613/BM.2013.040',
  wbit: 'https://onlinelibrary.wiley.com/doi/full/10.1111/trf.16716',
  npg: 'https://digitalassets.jointcommission.org/api/public/content/9ca80055182b4274842a5780a94f2c82?v=149a13a9',
  cardiff: 'https://cavuhb.nhs.wales/files/policies-procedures-and-guidelines/patient-safety-and-quality/p-q-patient-safety/uhb-101patient-identification-procedure',
  cannula: 'https://academic.oup.com/bja/article/99/6/871/247853',
  needleReview: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4900414/',
  lang: 'https://www.sciencedirect.com/science/article/pii/S0304395904006153',
  who: 'https://iris.who.int/server/api/core/bitstreams/10682984-b7a0-4e4b-bd32-0cbc7d22136b/content',
  askResults: 'https://insightsimaging.springeropen.com/articles/10.1007/s13244-009-0003-1',
  jmir: 'https://www.jmir.org/2026/1/e94098',
  sdms: 'https://www.sdms.org/about/who-we-are/scope-of-practice',
  bmus: 'https://www.bmus.org/media/resources/2025-SoR-and-BMUS-guidelines-9th-Ed-FINAL.pdf',
  readback: 'https://academic.oup.com/ajcp/article-abstract/121/6/801/1759292',
  rci: 'https://ce.rci.edu/courses/customer-service-and-de-escalation-in-patient-care',
  amt: 'https://amtlearning.americanmedtech.org/content/%E2%80%8B%E2%80%8Bessential-soft-skills-phlebotomists%E2%80%8B-ce-10',
  contraCosta: 'https://ceu.ccmcc.org/course/communication-in-phlebotomy',
  rutgers: 'https://cpe.rutgers.edu/healthcare/patient-education',
  weitzman: 'https://education.weitzmaninstitute.org/professionalism',
  trainingLeader: 'https://healthcare.trainingleader.com/product/patient-communication-for-medical-assistants/',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
