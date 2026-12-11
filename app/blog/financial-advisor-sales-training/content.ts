import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'financial-advisor-sales-training',
  title: 'Financial Advisor Sales Training: Six Client Conversations, the Lines Compliance Will Not Let You Say, and a Practice Plan',
  seoTitle: 'Financial Advisor Sales Training: Six Client Conversations',
  description:
    'Financial advisor sales training built on six client conversations: a stronger line for each, the FINRA and SEC limits, fees said in dollars, prices and a plan.',
  datePublished: '2026-12-11',
  faqs: [
    {
      q: 'What is financial advisor sales training?',
      a: 'It teaches advisors to win and keep clients through a handful of conversations: the first meeting, the fee conversation, the prospect who already has an advisor, the rollover recommendation, the call after a market drop and the referral moment. Good programs give a line for each, the regulatory limits on what can be said, and repeated practice with feedback. License exams such as the SIE, Series 7 and Series 66 cover products and rules, not these conversations.',
    },
    {
      q: 'How much does sales training for financial advisors cost?',
      a: 'Published prices are rare. In December 2026 Bill Bachrach’s AdvisorRoadmap listed $2,500 a year (or 12 payments of $300) for its coached membership, with a self-study tier shown at $900 a year, and his Committed Advisor Mastermind at $5,000 a month for four years. Firms such as Tyson Group, SBI Growth and BlueEye Advisory quote custom programs on request. License exams are separate: FINRA lists the SIE at $100, Series 7 at $395 and Series 66 at $177.',
    },
    {
      q: 'What can a financial advisor not say to a client?',
      a: 'FINRA Rule 2210 bans false, exaggerated, unwarranted, promissory or misleading statements in communications, and bars predicting or projecting performance or implying past performance will recur. So “you’ll be back to even next year” and “this fund has never lost money, so it’s safe” are out. Under Regulation Best Interest a broker-dealer cannot put its own interest ahead of the client’s when recommending, and disclosure alone does not satisfy that standard. Your firm’s compliance team decides how these apply to your scripts.',
    },
    {
      q: 'How should a financial advisor explain fees?',
      a: 'Say the fee as a dollar amount for the client’s own assets, then say what it pays for. “Our fee is 1%” is a percentage the client has to work out; “on your $800,000 that is $8,000 a year, about $2,000 a quarter” is a number they can weigh. Point to your Form CRS, which every registered investment adviser must deliver before or at the time the advisory contract is signed.',
    },
    {
      q: 'Should financial advisors ask clients for referrals?',
      a: 'Asking often does not seem to help. In the Kitces Research 2026 marketing study, practices that never proactively asked for referrals had median referral-driven client growth of 5.4%, against 3.0% for practices that asked more than once a year. Practices with a clear niche also got referrals far more cheaply. A better habit is to describe who you help in one sentence so clients can recognize the right introduction.',
    },
    {
      q: 'How long does it take to train a new financial advisor?',
      a: 'The US Bureau of Labor Statistics classes the job as needing long-term on-the-job training after a bachelor’s degree. Licensing can take a few months of study, but conversation skills take longer. A workable start is six weeks of 20-minute practice sessions, three times a week, one conversation at a time, with a pass mark for each before the advisor runs it with a real client alone.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 11, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'why-different', label: 'Why advisors need their own' },
  { id: 'conversations', label: 'Six conversations' },
  { id: 'fees', label: 'Saying the fee' },
  { id: 'compliance', label: 'What you cannot say' },
  { id: 'referrals', label: 'Referrals' },
  { id: 'programs', label: 'Programs and prices' },
  { id: 'plan', label: 'Six-week practice plan' },
  { id: 'practice-tools', label: 'Practice tools' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 11, 2026.
export const SRC = {
  blsOoh: 'https://www.bls.gov/ooh/business-and-financial/personal-financial-advisors.htm',
  kitces: 'https://www.kitces.com/wp-content/uploads/2026/09/Kitces-Marketing-Survey-2026-3.pdf',
  finra2210: 'https://www.finra.org/rules-guidance/rulebooks/finra-rules/2210',
  finraRegBi: 'https://www.finra.org/rules-guidance/guidance/reports/2026-finra-annual-regulatory-oversight-report/reg-bi-form-crs',
  finraInvestor: 'https://www.finra.org/investors/insights/sec-regulation-best-interest-and-form-crs-what-you-need-know',
  formCrs: 'https://www.ecfr.gov/current/title-17/section-275.204-5',
  finraExams: 'https://www.finra.org/registration-exams-ce/qualification-exams',
  cfpHandbook: 'https://www.cfp.net/-/media/files/cfp-board/cfp-certification/exam/exam-candidate-handbook.pdf',
  roadmap: 'https://www.youradvisorroadmap.com/',
  tyson: 'https://www.tysongroup.com/industries/financial-services-sales-training',
  sbi: 'https://sbigrowth.com/financial-services-sales-training',
  blueeye: 'https://blueeyeadvisory.com/sales-training-financial-advisors',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export type ConvoId = 'happy' | 'first' | 'fee' | 'rollover' | 'drop' | 'referral'

export type Convo = {
  id: ConvoId
  name: string
  when: string
  client: string
  weak: string
  weakStamp: string
  strong: string
  strongStamp: string
  why: string
  pass: string
}

// Example lines written for this guide. Amounts and fees are examples, not advice.
export const CONVOS: Convo[] = [
  {
    id: 'happy',
    name: 'Has an advisor',
    when: 'Prospect',
    client: '“Honestly, we’re happy with the advisor we have.”',
    weak: '“A lot of advisors charge too much and underperform. Let me take a look at what they’ve got you in.”',
    weakStamp: 'Attacked the rival',
    strong: '“Good, that matters. What have they helped you with most? If there’s one thing you wish they did, that’s usually where a second opinion earns its keep.”',
    strongStamp: 'Found the gap',
    why: 'It respects the relationship and asks one question that surfaces what is missing, without criticizing anyone.',
    pass: 'No criticism of the other advisor; one question about what is missing',
  },
  {
    id: 'first',
    name: 'First meeting',
    when: 'Week 1',
    client: '“We’ve saved a fair amount. We just want to know if we’re okay.”',
    weak: '“Great. Let me walk you through our model portfolios and how they’ve done over ten years.”',
    weakStamp: 'Pitched the product',
    strong: '“That’s the right question. Before any numbers: what does okay mean to each of you? Retiring at 60, helping the kids, something else?”',
    strongStamp: 'Asked both of them',
    why: 'Goals come before products, and asking each person separately stops one spouse from answering for both.',
    pass: 'Asks every decision maker a goal question before showing any product',
  },
  {
    id: 'fee',
    name: 'The fee',
    when: 'Week 2',
    client: '“So what do you charge?”',
    weak: '“It’s just one percent, and that covers pretty much everything.”',
    weakStamp: 'Fee made small',
    strong: '“On your $800,000 our fee is 1%, so $8,000 a year, about $2,000 a quarter. Here’s what that pays for, and here’s our relationship summary with every cost in it.”',
    strongStamp: 'Said in dollars',
    why: 'A dollar amount for their own money is something a client can weigh. “Just” and “pretty much everything” invite a complaint later.',
    pass: 'States the fee in dollars for this client and points to Form CRS without being asked twice',
  },
  {
    id: 'rollover',
    name: 'Rollover',
    when: 'Month 1',
    client: '“Should I roll my old 401(k) over to you?”',
    weak: '“Absolutely. We’ll get you better returns than that plan ever will.”',
    weakStamp: 'Unwarranted claim',
    strong: '“Maybe. Let’s compare first: what your plan charges, what it offers, and what we’d charge. If staying put is better, I’ll tell you. If we recommend moving it, you’ll get the reasons in writing.”',
    strongStamp: 'Compared first',
    why: 'It promises nothing about returns and puts the comparison before the recommendation, which is what a best-interest standard asks for.',
    pass: 'Compares costs and options before recommending; promises no returns',
  },
  {
    id: 'drop',
    name: 'Market drop',
    when: 'Month 8',
    client: '“The market’s down 15%. Should we get out before it gets worse?”',
    weak: '“Don’t worry, it always comes back. You’ll be back to even by next year.”',
    weakStamp: 'Promissory',
    strong: '“Nobody likes seeing that number. Let’s look at what this money is for. Your next five years of withdrawals sit in cash and bonds, so nothing has to be sold today. Want to talk through what selling would change?”',
    strongStamp: 'Plan, not promise',
    why: 'It acknowledges the fear, ties the answer to the client’s own plan and leaves the decision with them. It predicts nothing.',
    pass: 'No prediction; ties the answer to the plan and time horizon; offers a choice',
  },
  {
    id: 'referral',
    name: 'Referral',
    when: 'Month 12',
    client: '“This year has been really helpful, thank you.”',
    weak: '“Glad to hear it! Who are three friends who could use my help?”',
    weakStamp: 'Transactional ask',
    strong: '“Thank you. I mostly work with couples about five years from retirement, a lot of them teachers and nurses. If someone like that ever asks who you use, I’m always glad to talk.”',
    strongStamp: 'Niche, said once',
    why: 'It tells the client exactly who to think of, once, without asking for names.',
    pass: 'Describes the ideal client in one sentence; does not ask for a list of names',
  },
]

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
