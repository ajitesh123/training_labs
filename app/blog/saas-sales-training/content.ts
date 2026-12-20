import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'saas-sales-training',
  title: 'SaaS Sales Training: What Each Role Should Practice, From First Call to Renewal',
  seoTitle: 'SaaS Sales Training: What to Practice, by Role',
  description:
    'SaaS sales training by role: what SDRs, AEs and CSMs should practice from first call to renewal, what courses cost in 2026, and four drills with pass marks.',
  datePublished: '2026-12-20',
  faqs: [
    {
      q: 'What is SaaS sales training?',
      a: 'SaaS sales training teaches the people who sell subscription software, usually SDRs, account executives and customer success or account managers, to run the conversations a recurring-revenue deal depends on: prospecting, discovery, demos and pricing before the signature, and onboarding, renewal and expansion after it. Good programs pair a method with regular practice of those conversations on your own product and buyers.',
    },
    {
      q: 'What should SaaS sales training cover?',
      a: 'The whole customer lifecycle, not only the close. Before the signature: discovery that finds a dated reason to buy, a demo that follows discovery, and a pricing call that explains seats or usage. After it: adoption check-ins, renewals where usage is low, and expansion calls. In the Bridge Group’s 2026 survey, 38% of companies gave account executives sole or blended ownership of renewal and expansion, nearly double the 2024 share.',
    },
    {
      q: 'How much does SaaS sales training cost?',
      a: 'Published prices in December 2026 run from free (HubSpot Academy’s Inbound Sales certification) to $3,500 per person for a Winning by Design open course. MEDDIC Academy’s full MEDDPICC course is $297 for the first year, JB Sales PRO is $497, Caliber is $997 per user a year, and SalesHood, which includes a 22-lesson B2B SaaS course, lists $45 to $85 per user a month. Team programs are usually quoted.',
    },
    {
      q: 'How long does it take to ramp a SaaS account executive?',
      a: 'The Bridge Group’s 2026 survey of 158 B2B companies found an average of 6.2 months to full productivity, the longest in the study’s history, up from 5.7 months in 2024 and 5.3 months in 2022. Companies also asked for 3.7 years of experience at hire, up from 2.7 years in 2022.',
    },
    {
      q: 'Should SaaS reps be trained on renewals and expansion?',
      a: 'Yes, if they own any of it. Expansion from existing customers was a median 40% of new ARR in Benchmarkit’s 2025 report, and High Alpha’s 2025 survey found companies above $50 million in ARR get about 60% of new ARR from existing customers. A renewal where the customer uses a third of their seats is as hard as a first demo, and it needs the same practice.',
    },
    {
      q: 'What is the best SaaS sales training program?',
      a: 'It depends on the gap you see on calls. Winning by Design teaches one recurring-revenue model across sales and customer success, MEDDIC Academy teaches enterprise qualification, JB Sales focuses on prospecting and closing, and HubSpot Academy covers the basics for free. Whichever you buy, budget for weekly practice of the conversations it teaches, on your own product, or the method fades.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 20, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'different', label: 'What makes SaaS different' },
  { id: 'roles', label: 'Who practices what' },
  { id: 'discovery', label: 'Drill 1: discovery' },
  { id: 'demo', label: 'Drill 2: the demo' },
  { id: 'pricing', label: 'Drill 3: the pricing call' },
  { id: 'renewal', label: 'Drill 4: the renewal' },
  { id: 'programs', label: 'Programs and prices' },
  { id: 'weekly', label: 'A weekly practice plan' },
  { id: 'practice-tools', label: 'Where AI practice fits' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 20, 2026.
export const SRC = {
  bridge: 'https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics',
  bridgePdf: 'https://991.fs1.hubspotusercontent-na1.net/hubfs/991/resources/TBG_2026_SaaS_AE_Metrics.pdf',
  benchmarkit: 'https://www.benchmarkit.ai/2025benchmarks',
  aleph: 'https://getaleph.com/answers/net-revenue-retention-saas-2026',
  highAlpha: 'https://2994607.fs1.hubspotusercontent-na1.net/hubfs/2994607/2025%20SaaS%20Benchmarks%20Report.pdf',
  salesHoodCourse: 'https://saleshood.com/sales-training/b2b-saas-sales/',
  salesHoodPricing: 'https://saleshood.com/pricing/',
  klozers: 'https://www.klozers.com/sales-training-courses/saas-sales-training-course',
  meddic: 'https://trainings.meddic.academy/courses/MEDDPICC',
  jbSales: 'https://learn.jbarrows.com/pages/PRO',
  wbd: 'https://www.pitchmonster.io/sales-training-programs/providers/winning-by-design',
  spiced: 'https://winningbydesign.com/spiced-framework',
  caliber: 'https://caliber.io/pricing',
  hubspot: 'https://academy.hubspot.com/courses/inbound-sales',
  snapDiscovery: 'https://www.snapsdr.com/blog/discovery-call-questions',
  snapDemo: 'https://www.snapsdr.com/blog/sales-demo-script',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
