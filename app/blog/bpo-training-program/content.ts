import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'bpo-training-program',
  title: 'BPO Training Program: A New-Hire Curriculum From Classroom to Live Calls',
  seoTitle: 'BPO Training Program: Curriculum, Timeline, Nesting',
  description:
    'A BPO training program takes new hires to live calls in about 4 to 10 weeks. The phases, India’s 450-hour voice standard, mock calls, nesting and attrition.',
  datePublished: '2026-11-30',
  faqs: [
    {
      q: 'What is a BPO training program?',
      a: 'It is the structured path a new hire follows from joining day to taking live customer contacts on a client process. It usually has five parts: orientation, foundation skills (communication, voice and accent, call handling), product and systems training for the client, a certification test, and nesting, where the new agent handles live calls with a trainer or subject matter expert nearby. Refreshers follow every time the client changes the process.',
    },
    {
      q: 'How long is BPO training?',
      a: 'Most voice processes take about 4 to 10 weeks from orientation to full production. PITON-Global (December 2025) describes one to two days of orientation, one to two weeks of foundation skills, one to four weeks of product and systems training, and two to four weeks of nesting. ZeniaHR says simple processes may train for one to two weeks, while technical support, banking or healthcare processes can take four weeks or more before nesting.',
    },
    {
      q: 'What is nesting in BPO?',
      a: 'Nesting is the supervised stretch between classroom training and working independently. New agents take real calls, chats or emails with softer targets while trainers, subject matter experts or team leaders listen, review and coach. Agents usually move to production once they meet the process’s quality threshold for a set number of days, so the exit should be a score, not a date.',
    },
    {
      q: 'What is taught in BPO voice process training?',
      a: 'Communication and listening, telephone etiquette, voice and accent, call opening and closing, identity verification, hold and transfer procedures, call categorization and documentation, the client’s products and policies, the CRM, dialer and ticketing systems, and data protection rules. India’s national qualification for a domestic voice customer care executive (SSC/Q2210) runs 450 hours, of which 272 are practical.',
    },
    {
      q: 'How many mock calls should a new BPO agent take before nesting?',
      a: 'There is no published standard, so set one. A useful rule is a scored mock call on each of the process’s most common call types every training day once systems training starts, and a pass on the full QA form for each call type before the certification test. Ten to fifteen scored calls per call type is a reasonable starting target for most voice processes.',
    },
    {
      q: 'How do you measure a BPO training program?',
      a: 'Track five numbers per batch: the share of hires who finish classroom training, the certification pass rate on the first attempt, days in nesting before the quality threshold is met, QA scores in the first four weeks of production, and how many of the batch are still on the floor at 90 days. Compare batches, trainers and sites on the same numbers.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'November 30, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'phases', label: 'Phases and how long' },
  { id: 'curriculum', label: 'What the curriculum covers' },
  { id: 'mock-calls', label: 'Scored mock calls' },
  { id: 'nesting', label: 'Nesting exit rules' },
  { id: 'attrition', label: 'Attrition and batch cost' },
  { id: 'measure', label: 'How to measure it' },
  { id: 'ai-practice', label: 'Where AI practice fits' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const SRC = {
  piton: 'https://www.piton-global.com/blog/how-long-is-the-training-period-in-philippine-call-centers',
  pitonPrograms:
    'https://www.piton-global.com/blog/what-training-programs-should-businesses-expect-from-call-center-services-in-the-philippines',
  zenia: 'https://www.zeniahr.com/hrms/industries/bpo-call-centres/training',
  seismic: 'https://www.seismic.com/explainers/call-center-training',
  reliasourcing: 'https://reliasourcing.com/resources/news/working-life-101-nesting-in-bpo',
  nqrVoice:
    'https://www.nqr.gov.in/qualification/file/QF_SSC2210_Customer%20Care%20Executive%20Domestic%20Voice_V3.0_Eng.pdf',
  nqrAssociate:
    'https://www.nqr.gov.in/qualification/file/QF_SSC2202_Associate%20Customer%20care%20(Voice%20and%20Non-Voice)_V3.0.pdf',
  nqrIt: 'https://www.nqr.gov.in/qualification/file/Qfile_IT%20Customer%20Care%20Executive.pdf',
  dgt: 'https://dgt.gov.in/sites/default/files/2024-02/BPO_Executive.pdf',
  cibo: 'https://www.cib.org.ph/blogs/attrition-levels-in-the-global-itbpm-industry',
  callForce: 'https://callforce.global/blog/call-center-attrition',
  actigy: 'https://actigy.com/resources/bpo-attrition-rate-benchmark',
  verint:
    'https://www.verint.com/press-room/2026-press-releases/nearly-one-third-of-contact-center-agents-plan-to-quit-as-agent-experience-falls-short',
  ascentify:
    'https://www.ascentify.com/training/case-studies/having-bpos-training-time-to-3-weeks-and-reducing-complaints',
  ttai: 'https://www.toughtongueai.com/pricing/',
}
