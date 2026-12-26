import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'cus-nursing',
  title: 'CUS in Nursing: What to Say When an Order Looks Wrong, With Examples for Eight Situations',
  seoTitle: 'CUS in Nursing: Examples, Two-Challenge Rule, Practice',
  description:
    'CUS in nursing means I’m concerned, I’m uncomfortable, this is a safety issue. Examples for eight situations, the two-challenge rule, and a practice drill.',
  datePublished: '2026-12-27',
  faqs: [
    {
      q: 'What does CUS stand for in nursing?',
      a: 'CUS stands for “I’m concerned,” “I’m uncomfortable” and “This is a safety issue.” It is a TeamSTEPPS tool from AHRQ: state your concern, then why you are uncomfortable, and if the conflict is not resolved, state that there is a safety issue. If the safety issue is not acknowledged, a supervisor should be notified. The words work because the whole team agrees in advance what each one signals.',
    },
    {
      q: 'What is an example of CUS in nursing?',
      a: 'A nurse sees an order for 250 mg of metoprolol for a patient who takes 25 mg at home. “I’m concerned. The order says 250 of metoprolol, and his home dose is 25.” If the prescriber brushes it off: “I’m uncomfortable giving ten times his home dose. His pressure is 100 over 60.” If it is still not resolved: “This is a safety issue. I’m holding the dose until we confirm it.” Each step adds a fact, and the last one names an action.',
    },
    {
      q: 'What is the two-challenge rule in nursing?',
      a: 'AHRQ’s two-challenge rule says it is the challenger’s responsibility to voice a concern at least two times so it is heard. If the outcome is still not acceptable, the challenger takes a stronger course of action, turning to the supervisor and up the chain of command, and tells the team that more input has been sought. The person challenged must acknowledge the concern, and any team member may stop the line for an essential safety breach.',
    },
    {
      q: 'What is the difference between CUS and SBAR?',
      a: 'SBAR structures a report: situation, background, assessment and a request. CUS is for when the request or concern is brushed off. Many calls start as SBAR and turn into CUS after the first “it’s fine.” SBAR organizes the facts; CUS tells the listener how serious you are and that you will not proceed until it is resolved.',
    },
    {
      q: 'What should a nurse do if the doctor still says no after CUS?',
      a: 'Follow your facility’s chain-of-command policy. Under AHRQ’s two-challenge rule, after two attempts the challenger takes a stronger course of action: the charge nurse or supervisor first, then further up the chain, while telling the team that more input has been sought. Hold the action that worries you while this happens if your policy allows, and record what happened as your documentation policy requires.',
    },
    {
      q: 'Does CUS or speaking-up training work?',
      a: 'Practice seems to matter more than teaching. A 2023 meta-analysis of assertive communication training for nurses and nursing students (11 studies, 1,299 participants) found speaking up about medical errors rose from 38% of opportunities before training to 78% after. A 2016 randomized study found that a 50-minute workshop alone did not change practicing anesthesiologists’ speaking up in a simulated case.',
    },
  ],
}

// All opened December 26 and 27, 2026.
export const SRC = {
  cus: 'https://www.ahrq.gov/teamstepps-program/curriculum/mutual/tools/cus.html',
  rule: 'https://www.ahrq.gov/teamstepps-program/curriculum/mutual/tools/rule.html',
  desc: 'https://www.ahrq.gov/teamstepps-program/curriculum/mutual/tools/desc.html',
  ismp2021: 'https://www.ismp.org/sites/default/files/newsletter-issues/20220224.pdf',
  ismp2013: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5215268/',
  silent: 'https://www.aacn.org/-/media/aacn-website/nursing-excellence/healthy-work-environment/silenttreatmentexecutivesummary.pdf',
  schwappach: 'https://pubmed.ncbi.nlm.nih.gov/25287114/',
  fischer: 'https://bpb-us-e1.wpmucdn.com/sites.gatech.edu/dist/d/917/files/2018/10/Fischer_Orasanu-AIAA99.pdf',
  chen: 'https://doi.org/10.1016/j.nedt.2023.105831',
  raemer: 'https://pubmed.ncbi.nlm.nih.gov/26703413/',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

export const meta = {
  category: 'Skills Guide',
  date: 'December 27, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why-silent', label: 'Why nurses hint instead' },
  { id: 'each-word', label: 'What each word signals' },
  { id: 'examples', label: 'Examples for 8 situations' },
  { id: 'two-challenge', label: 'After the second no' },
  { id: 'cus-vs-sbar', label: 'CUS, SBAR and DESC' },
  { id: 'practice', label: 'A 15-minute drill' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]
