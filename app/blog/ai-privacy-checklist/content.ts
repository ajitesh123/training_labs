import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'ai-privacy-checklist',
  title: 'AI Privacy Checklist for Training Tools: The Customer Is Invented, Your Employee Isn’t',
  seoTitle: 'AI Privacy Checklist for Training Tools: 12 Questions',
  description:
    'An AI privacy checklist for roleplay and training tools: twelve vendor questions, what survives when you press delete, and a note to send your team.',
  datePublished: '2026-12-17',
  faqs: [
    {
      q: 'What should an AI privacy checklist cover?',
      a: 'For a training tool, four things: what goes into a practice call, which companies hear it, how long each one keeps it, and who sees the score. Most general AI checklists cover encryption and governance but skip the last one. Get three answers in writing before you sign: whether any supplier trains models on your recordings, how many days the audio, transcript and score are kept, and who can open a score.',
    },
    {
      q: 'Does HIPAA apply to AI roleplay training?',
      a: 'It depends on what goes into the scenario. HIPAA protects information about real patients. If the patient in the practice call is invented, there is no patient information to protect. If staff paste in real records, or tell a real patient’s story, the vendor is handling protected health information and needs a signed business associate agreement first. Taking out the name is not enough: initials and admission dates still count as identifiers.',
    },
    {
      q: 'Can we rely on employee consent to record practice calls?',
      a: 'In Europe, usually not. The European Data Protection Board says employees can give free consent only in exceptional circumstances, because it is hard to say no to an employer. Employers normally need another legal basis, and they still have to tell people clearly what is recorded, why, who sees it and when it is deleted. Ask your data protection lead which basis applies.',
    },
    {
      q: 'Is it legal for an AI training tool to score emotion or tone of voice?',
      a: 'In the European Union, using AI to work out employees’ emotions from their voice or face is banned at work, except for medical or safety reasons. The Commission’s guidelines, which are not binding, allow it for personal training only if the results are not shared with HR and cannot affect assessment or promotion. Judging the words in a transcript is a different matter and is not covered by that ban.',
    },
    {
      q: 'Is a SOC 2 report enough?',
      a: 'No, though you should still ask for one. A SOC 2 report tells you whether the security controls a vendor describes are really there. It does not tell you whether a speech supplier learns from your recordings, how many days a transcript is kept, or whether a manager can open a rep’s worst practice call. Ask those questions separately.',
    },
    {
      q: 'How long should we keep practice recordings?',
      a: 'No law gives a number for practice calls, so choose one and write it down. We suggest 30 days for audio, because feedback on a practice call is useless after that, and one score per skill for as long as the program runs. Whatever you pick, make sure your vendor’s suppliers are on the same clock or a shorter one.',
    },
  ],
}

export const meta = {
  category: 'Buying Guide',
  date: 'December 17, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'whose-data', label: 'Whose data is it?' },
  { id: 'invented', label: 'Invent the customer' },
  { id: 'checklist', label: 'The twelve questions' },
  { id: 'delete', label: 'After you press delete' },
  { id: 'score', label: 'Who sees the score' },
  { id: 'laws', label: 'HIPAA, GDPR, DPDP' },
  { id: 'note', label: 'A note for your team' },
  { id: 'our-answers', label: 'Ask us too' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 17, 2026.
export const SRC = {
  hhsCloud: 'https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html',
  hhsDeid: 'https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html',
  openai: 'https://developers.openai.com/api/docs/guides/your-data',
  anthropic: 'https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data',
  deepgram: 'https://developers.deepgram.com/docs/the-deepgram-model-improvement-partnership-program',
  eleven: 'https://elevenlabs.io/docs/developers/resources/zero-retention-mode',
  hyperbound: 'https://www.hyperbound.ai/privacy-policy',
  quantified: 'https://www.quantified.ai/privacy-policy',
  mursion: 'https://www.mursion.com/privacy-policy/',
  ravid: 'https://onlinelibrary.wiley.com/doi/10.1111/peps.12514',
  euGuide: 'https://ai-act-service-desk.ec.europa.eu/sites/default/files/2026-01/guide-prohibited_en.pdf',
  euAnnex: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3',
  euDates: 'https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force',
  edpb: 'https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_202005_consent_en.pdf',
  dpdp: 'https://dpdpr.in/act/section-7/',
  bipa: 'https://fkks.com/passle-post/ai-product-features-are-a-growing-target-in-bipa-litigation/',
  techtarget: 'https://www.techtarget.com/searchenterpriseai/tip/Address-top-AI-privacy-concerns-with-this-checklist',
  ttaiPolicy: 'https://app.toughtongueai.com/privacy-policy',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
