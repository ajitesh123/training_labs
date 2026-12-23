import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'deliver-bad-news-over-the-phone',
  title: 'How to Deliver Bad News Over the Phone: The First Minute, Family Calls and Voicemail',
  seoTitle: 'How to Deliver Bad News Over the Phone, Word for Word',
  description:
    'How to deliver bad news over the phone: what to check before you dial, the first minute word for word, calls to family, voicemail rules, and how to practice.',
  datePublished: '2026-12-23',
  faqs: [
    {
      q: 'How do you deliver bad news over the phone?',
      a: 'Prepare first: confirm the result, block quiet time, and know the next step you will offer. On the call, confirm you have the right person, ask whether it is a good time and whether they are somewhere private, give a short warning, then say the news in one plain sentence and stop talking. Respond to the emotion before adding facts, ask what they understood, agree a next step with a day and time, and document the call.',
    },
    {
      q: 'Do doctors deliver bad news over the phone?',
      a: 'Yes, often. In a survey of 437 cancer patients at the NIH Clinical Center (Figg and colleagues, 2010), 18% first heard their diagnosis by phone. In a 2015 study of 301 skin biopsy patients, 67.1% preferred a phone call from their physician for their results, though 40.5% wanted a different method if the result was malignant. As a general rule, the American Family Physician guidance (2009) says results are better given in person, with the phone used when that is not practical.',
    },
    {
      q: 'Is it worse to get bad news over the phone than in person?',
      a: 'The evidence is mixed. A 2023 meta-analysis in the Journal of General Internal Medicine (Mueller and colleagues) found no difference in anxiety, depression or post-traumatic stress between bad news given by phone and in person, but it included only a few small studies. Patients in the 2010 NIH survey rated their satisfaction lower when the diagnosis came by phone. How the news is given seems to matter more than the channel.',
    },
    {
      q: 'What can you leave on a voicemail for a patient?',
      a: 'Very little. HHS guidance on the HIPAA Privacy Rule says providers may leave messages but should limit the information, for example only the provider’s name and number, information needed to confirm an appointment, or a request to call back. Never leave a result or the name of the test on a voicemail, and call again the same day.',
    },
    {
      q: 'How do you break bad news to a patient’s family over the phone?',
      a: 'First check who you are allowed to tell. HIPAA lets providers share information relevant to a family member’s involvement in care if the patient agrees or does not object, or in the patient’s best interest if the patient is not able to agree. On the call, confirm who you are speaking to, ask whether they are somewhere safe to talk and whether anyone is with them, then use plain words. When someone has died, the GRIEV_ING approach advises saying “died” or “dead” rather than a euphemism.',
    },
    {
      q: 'How can staff practice breaking bad news by phone?',
      a: 'With short scored role plays on a phone or speakerphone, so there is no face to read. A 2026 study of 74 nurses and doctors using the ISBAR Plus telephone tool found full marks for content and clarity rose from 1% to 49% after training. Score must-pass items, such as confirming identity, separately from skills such as staying silent after the news.',
    },
  ],
}

export const meta = {
  category: 'Skills Guide',
  date: 'December 23, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'phone-or-in-person', label: 'Phone or in person?' },
  { id: 'before-you-dial', label: 'Before you dial' },
  { id: 'first-minute', label: 'The first minute' },
  { id: 'who-answered', label: 'Who picks up, and voicemail' },
  { id: 'family-calls', label: 'Calling the family' },
  { id: 'portal-first', label: 'When they saw it first' },
  { id: 'after-the-call', label: 'Ending the call' },
  { id: 'practice', label: 'How to practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 23, 2026.
export const SRC = {
  aafp: 'https://www.aafp.org/pubs/afp/issues/2009/0901/p520.html',
  figg: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2917319/',
  choudhry: 'https://pubmed.ncbi.nlm.nih.gov/25831475/',
  mueller: 'https://link.springer.com/article/10.1007/s11606-023-08323-z',
  steitz: 'https://pubmed.ncbi.nlm.nih.gov/36939703/',
  johnson: 'https://pubmed.ncbi.nlm.nih.gov/29877913/',
  hobgood: 'https://pubmed.ncbi.nlm.nih.gov/15805319/',
  acep:
    'https://www.acep.org/siteassets/uploads/uploaded-files/acep/clinical-and-practice-management/resources/academics/deathnotificationtrainersmanual.pdf',
  odonovan: 'https://link.springer.com/article/10.1186/s12909-026-09794-4',
  vitaltalk: 'https://vitaltalk.org/serious-news/',
  hhsMessages: 'https://www.hhs.gov/hipaa/for-professionals/faq/may-health-care-providers-leave-messages/index.html',
  hhsPhone:
    'https://www.hhs.gov/hipaa/for-professionals/faq/may-a-health-care-provider-discuss-information-over-the-phone-with-the-patients-family/index.html',
  hhsFamily: 'https://www.hhs.gov/hipaa/for-individuals/faq/can-my-health-care-provider-share-or-discuss-my-health-information-with-my-family/index.html',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
