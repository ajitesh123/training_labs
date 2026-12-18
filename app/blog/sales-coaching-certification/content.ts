import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'sales-coaching-certification',
  title: 'Sales Coaching Certification: What Each Program Makes You Prove, and What It Costs',
  seoTitle: 'Sales Coaching Certification: Programs, Prices, Tests',
  description:
    'Sales coaching certification compared: programs from $197 to $9,000, what each one checks before it certifies you, the ICF route, and how to certify managers yourself.',
  datePublished: '2026-12-18',
  faqs: [
    {
      q: 'What is the best sales coaching certification?',
      a: 'The best one is the one that checks what you need proved. Most sales coaching certificates are earned by finishing lessons or passing a quiz. If you manage a team and want proof you can coach, pick a program where someone watches you coach, such as the Institute of Sales Coaching’s Level 1 (£2,250 in December 2026), which ends with a portfolio and a live assessed coaching role play. If you want to coach clients for a living, look at the ICF’s ACC credential.',
    },
    {
      q: 'How much does a sales coaching certification cost?',
      a: 'In December 2026, self-paced options ran from $197 (Transformation Academy) to $399 or $599 (GLI). RAIN Sales Coaching was $199 a month for a course of about two months. The Institute of Sales Coaching charged £2,250 for Level 1 and £2,750 for Level 2. Strategy Sprints charged $7,500 to $9,000 plus $1,995 a year to renew. Korn Ferry, Richardson, the Brooks Group and SBI quote team programs on request.',
    },
    {
      q: 'How do I become a certified sales coach?',
      a: 'Decide who the certificate is for. For your own sales team, choose a program that observes you coaching a rep and asks you to log real coaching sessions. For outside clients, the ICF’s ACC asks for 60 hours of coach training, 100 hours of client coaching (75 paid) with at least 8 clients, 10 hours of mentor coaching, a passed performance evaluation and a 60-question exam. Many coaches add a sales-specific program on top.',
    },
    {
      q: 'Is ICF certification worth it for a sales coach?',
      a: 'It is worth it if you coach clients outside your company, because ICF credentials are the widely recognized standard in coaching. ICF’s application fee for the ACC runs from $175 to $625 in December 2026, on top of your training. It does not test sales knowledge, so it says nothing about whether you can coach discovery or pricing. For a sales manager coaching their own team, it is usually more than the job needs.',
    },
    {
      q: 'How long does it take to get certified as a sales coach?',
      a: 'From about three hours (Sales Enablement Collective’s self-paced course) to three to six months (Institute of Sales Coaching). The ICF’s ACC takes longer because it needs 100 client coaching hours. Research suggests the longer formats are worth it: a 13-week coaching skills course produced larger gains than a two-day version of the same material, and managers took about six months before coaching felt worth the effort.',
    },
    {
      q: 'Can a company certify its own sales managers as coaches?',
      a: 'Yes, and for most teams it tells you more than a bought certificate. Agree a short rubric for a coaching conversation, have a senior leader watch each manager coach a real rep two or three times, and certify the managers who meet every line. At the US median sales manager wage, eight managers observed three times for 45 minutes costs about $1,300 of the observer’s time.',
    },
  ],
}

export const meta = {
  category: 'Coaching Guide',
  date: 'December 18, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'what-it-proves', label: 'What a certificate proves' },
  { id: 'compared', label: 'Programs compared' },
  { id: 'quote-only', label: 'Team programs that quote' },
  { id: 'weeks', label: 'Weeks beat a weekend' },
  { id: 'watched', label: 'What a watched session checks' },
  { id: 'icf', label: 'Do you need ICF?' },
  { id: 'in-house', label: 'Certify your own managers' },
  { id: 'which-one', label: 'Which one to choose' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 18, 2026.
export const SRC = {
  iscL1: 'https://www.instituteofsalescoaching.com/programmes/intermediate-sales-coaching',
  iscL2: 'https://www.instituteofsalescoaching.com/programmes/advanced-sales-coaching',
  sprints: 'https://www.strategysprints.com/certification',
  rain: 'https://www.rainsalestraining.com/sales-training-programs/online-sales-training/rain-sales-coaching',
  gli: 'http://www.certifications.ac/certifications/certified-sales-coach',
  transformation: 'https://store.transformationacademy.com/products/sales-coach-certification',
  sec: 'https://learn.salesenablementcollective.com/course/sales-coaching-certified-masters',
  croClub: 'https://croclub.com/career/best-sales-coaching-courses',
  richardson: 'https://www.richardson.com/sales-training-programs/sales-managers/sales-coaching/',
  kornFerry: 'https://www.kornferry.com/capabilities/leadership-professional-development/training-certification/sales/professional-sales-coaching',
  brooks: 'https://brooksgroup.com/sales-training/open-enrollment-training/',
  sbi: 'https://sbigrowth.com/on-demand/sales-coaching',
  lak: 'https://lakgroup.com/best-sales-coaching-programs',
  icfApply: 'http://coachingfederation.org/credentialing/apply-for-credential',
  icfExam: 'https://coachingfederation.org/credentialing/icf-credential-exams/acc-exam',
  icfExperience: 'https://coachingfederation.org/credentialing/prepare-for-icf-credential-application/experience-requirements',
  icfGuide: 'https://coachingfederation.org/wp-content/uploads/2024/12/icf-cs-acc-candidate-guide.pdf',
  icf2027: 'https://credentialprep.com/blog/icf-acc-requirements-2026/',
  grant2007: 'https://www.emerald.com/insight/content/doi/10.1108/00197850710761945/full/html',
  grant2010: 'https://www.tandfonline.com/doi/abs/10.1080/14697010903549440',
  bls: 'https://www.bls.gov/ooh/management/sales-managers.htm',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// BLS median hourly wage for sales managers, May 2025.
export const OBSERVER_WAGE = 71.28

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
