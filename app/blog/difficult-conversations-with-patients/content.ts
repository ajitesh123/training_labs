import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'difficult-conversations-with-patients',
  title: 'How to Have Difficult Conversations With Patients: Six Conversations and the First Words for Each',
  seoTitle: 'How to Have Difficult Conversations With Patients',
  description:
    'How to have difficult conversations with patients: serious news, anger, refusals, errors and goals of care, with the first words for each and how to practice.',
  datePublished: '2026-12-01',
  faqs: [
    {
      q: 'How do you have a difficult conversation with a patient?',
      a: 'Prepare the facts and the one message the patient must leave with. Work out which kind of conversation it is, because each needs a different first move: a warning shot before serious news, naming the emotion when someone is angry, finding the real disagreement when a patient refuses, showing you heard before you decline a request, an early apology after harm, and asking what matters before talking about treatment. Then speak in short sentences, allow silence, check understanding and close with a clear next step.',
    },
    {
      q: 'What are examples of difficult conversations in healthcare?',
      a: 'The common ones are delivering serious news such as a cancer diagnosis, calming a patient or relative who is angry about a wait or a decision, responding when a patient refuses a recommended treatment, declining a request for an antibiotic, test or medicine that will not help, disclosing an error or unexpected harm, and talking about goals of care when an illness is getting worse.',
    },
    {
      q: 'How do you handle difficult conversations with patients’ families?',
      a: 'Make sure the right people are in the room and you know the facts first. Ask what the family already understands before you add anything. When there is conflict, VitalTalk’s approach is to listen to the family’s story first, name the shared interest (usually the patient’s wellbeing), list a couple of options together and, where it fits, propose a trial for a set period. Some conflicts cannot be resolved, and it is acceptable to agree that you disagree while keeping the plan clear.',
    },
    {
      q: 'What should you say to an angry patient?',
      a: 'Start by naming what happened and the feeling, without arguing: for example, “You have waited two hours and nobody told you why. That is frustrating.” The American Family Physician review notes that anger is usually secondary to another emotion, such as feeling disrespected or abandoned. Then ask what matters most to the patient today, agree a plan, and set a clear boundary if the patient becomes threatening.',
    },
    {
      q: 'How should a clinician disclose a medical error to a patient?',
      a: 'AHRQ’s CANDOR toolkit advises an initial conversation within 60 minutes of identifying unexpected harm, followed by full disclosure once the investigation is complete, typically within 30 to 45 days. Explain what is known without guessing, apologize sincerely and early, describe the consequences and what is being done now, take responsibility for your role without blaming others or the system, and name a contact person for follow-up questions.',
    },
    {
      q: 'How can clinicians practice difficult conversations?',
      a: 'Write and rehearse the first sentence for each type of conversation, then role-play it with a colleague, a standardized patient or an AI patient, and get feedback on a short checklist: did you name the emotion, pause, check understanding and close with a plan? Formal training in error disclosure has been shown to improve physicians’ comfort, and Ariadne Labs reports its Serious Illness Conversation Guide has been used to train more than 28,000 clinicians.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 1, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why-hard', label: 'Why they go wrong' },
  { id: 'six-conversations', label: 'Six conversations' },
  { id: 'serious-news', label: 'Serious news' },
  { id: 'angry-patient', label: 'An angry patient' },
  { id: 'refusals', label: 'Refusals and requests' },
  { id: 'errors', label: 'When something went wrong' },
  { id: 'goals-of-care', label: 'Goals of care' },
  { id: 'practice', label: 'How to practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const SRC = {
  annals: 'https://pubmed.ncbi.nlm.nih.gov/41525693',
  medpage: 'https://www.medpagetoday.com/primarycare/generalprimarycare/119383',
  aafp: 'https://www.aafp.org/afp/2023/1100/difficult-patient-encounters',
  practicelink: 'https://www.practicelink.com/resource-center/physician-best-practice/how-to-communicate-with-difficult-patients',
  gponline: 'https://www.gponline.com/gp-training-having-difficult-conversations-patients-families/article/1906444',
  pharmj: 'https://pharmaceutical-journal.com/article/ld/approaching-difficult-situations-how-to-have-challenging-conversations',
  michigan: 'https://pedsanesthesia.org/wp-content/uploads/2021/03/How-to-Have-a-Difficult-Conversation-With-Patients-and-Families.pdf',
  csp: 'https://www.csp.org.uk/news/coronavirus/clinical-guidance/having-difficult-conversations',
  remap: 'https://vitaltalk.org/transitions-goals-of-care/',
  conflicts: 'https://vitaltalk.org/conflicts/',
  sicg: 'https://www.ariadnelabs.org/wp-content/uploads/2023/05/Serious-Illness-Conversation-Guide.2023-05-18.pdf',
  sicp: 'https://www.ariadnelabs.org/serious-illness-care/serious-illness-care-program',
  sicgRef: 'https://www.albertahealthservices.ca/assets/info/acp/if-acp-qi-sicg-clinician-reference-guide.pdf',
  candorGuide: 'https://www.ahrq.gov/patient-safety/settings/hospital/candor/impguide.html',
  candorChecklist: 'https://www.ahrq.gov/patient-safety/settings/hospital/candor/modules/checklist5.html',
  psnet: 'https://psnet.ahrq.gov/primer/disclosure-errors',
  antibiotics: 'https://www.ahrq.gov/sites/default/files/wysiwyg/antibiotic-use/ambulatory-care/communicating-decisions-one-pager.pdf',
  antibioticsTele: 'https://www.ahrq.gov/sites/default/files/wysiwyg/antibiotic-use/telemedicine/patient-communication-notes.pdf',
  ttai: 'https://www.toughtongueai.com/pricing/',
}
