import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'sales-training-in-hindi',
  title: 'Sales Training in Hindi and Hinglish: Scripts, Role Plays and a Four-Week Plan for Indian Sales Teams',
  seoTitle: 'Sales Training in Hindi: Hinglish Scripts and Role Plays',
  description:
    'Sales training in Hindi for Indian teams: when to use Hinglish, scripts the way customers talk, rupee amounts in lakh, a scoring rubric and a 4-week plan.',
  datePublished: '2026-12-11',
  faqs: [
    {
      q: 'Is sales training in Hindi better than training in English?',
      a: 'It is better when your customers buy in Hindi. Census 2011 counted 52.8 crore people, 43.63% of India, with Hindi as their mother tongue, but Hindi is spoken by under 5% of people in 12 states and union territories, including Tamil Nadu, Kerala, Andhra Pradesh and Karnataka. Train in the language your customers use on the phone, which for most Hindi-speaking buyers is Hinglish rather than formal Hindi or pure English.',
    },
    {
      q: 'What is Hinglish, and should salespeople use it?',
      a: 'Hinglish is Hindi grammar with English words mixed in, such as “fees kitni hai” or “EMI ka option hai kya”. Most Hindi-speaking customers talk this way, so a salesperson who answers in formal Hindi sounds like a recorded announcement. Use Hinglish on Hindi-led calls, switch to English when the customer does, and keep respect words like aap and ji throughout.',
    },
    {
      q: 'Where can I find free sales training in Hindi?',
      a: 'LearnVern offers a free Hindi course, Effective Communication in Sales, with more than three hours of video, and charges ₹1,249 if you want the NSDC certificate (December 2026). Paid Hindi courses we found cost ₹1,000 to ₹2,499. All of them teach concepts through video; none includes speaking practice with someone pushing back, so plan that part yourself.',
    },
    {
      q: 'How do you say large amounts in Hindi on a sales call?',
      a: 'Use lakh and hazaar, the way the customer counts. ₹1,20,000 is “ek lakh bees hazaar” or “1.2 lakh”. Write scripts with Indian digit grouping (1,20,000, not 120,000), say the amount once, and confirm it in digits on WhatsApp or SMS. Hindi has a separate word for most numbers up to 99, so drill the ones in your price list.',
    },
    {
      q: 'How long should sales training take for a Hindi-speaking team?',
      a: 'Plan four weeks of 15 to 20 minutes of practice a day on top of product training: openings and register in week one, discovery and the decision maker in week two, objections in week three, and full scored calls in week four. Gate live calls on a pass mark, such as 10 of 12 on the rubric with no zero.',
    },
    {
      q: 'How do you score a sales call that mixes Hindi and English?',
      a: 'Score behaviour, not grammar. Never mark someone down for switching languages. Mark them down for a mismatch, such as answering an English-led caller in formal Hindi, or for fumbling an amount, skipping the decision maker, discounting before clarifying an objection, or ending without a dated next step.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 11, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why-hindi', label: 'Why Hindi-first teams differ' },
  { id: 'register', label: 'Which language to train in' },
  { id: 'scripts', label: 'Scripts customers would say' },
  { id: 'objections', label: 'Objections in Hinglish' },
  { id: 'numbers', label: 'Saying amounts in lakh' },
  { id: 'courses', label: 'Hindi courses and prices' },
  { id: 'scoring', label: 'Scoring a Hinglish call' },
  { id: 'plan', label: 'Four-week plan' },
  { id: 'ai-practice', label: 'Testing an AI practice tool' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 11, 2026.
export const SRC = {
  census: 'https://censusindia.gov.in/nada/index.php/catalog/42458/download/46089/C-16_25062018.pdf',
  ieExplained: 'https://indianexpress.com/article/explained/explained-the-languages-india-speaks-7865060',
  ieMultilingual:
    'https://indianexpress.com/article/political-pulse/language-war-three-one-fourth-multilingual-south-urdu-data-census-9862733',
  hiacc: 'https://www.sciencedirect.com/science/article/pii/S2352340925006109',
  nature: 'https://www.nature.com/articles/s41599-024-03058-6',
  learnvern: 'https://www.learnvern.com/course/sales-communication-course-in-hindi',
  tsmadaan: 'https://tsmadaan.in/sales-training-course-in-hindi.html',
  iid: 'https://courses.iid.org.in/i-course/sales-mastery',
  uptroop: 'https://www.uptroop.io/hindi-regional-language-sales-training',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// Tough Tongue AI Business plan, read December 2026.
export const plan = {
  name: 'Business',
  monthly: 299,
  seats: 15,
  minutes: 2990,
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
