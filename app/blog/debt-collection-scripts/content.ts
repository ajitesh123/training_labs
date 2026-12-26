import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'debt-collection-scripts',
  title: 'Debt Collection Scripts: 10 Calls Word for Word, From the Voicemail to a Stop Request, With Pass Marks',
  seoTitle: 'Debt Collection Scripts: 10 Calls, Word for Word',
  description:
    'Debt collection scripts for 10 calls, word for word: opening, voicemail, third parties, payment plans, hardship, disputes and stop requests, with pass marks.',
  datePublished: '2026-12-27',
  faqs: [
    {
      q: 'What should a debt collection script include?',
      a: 'At minimum: a check that you are speaking to the right person before you mention the debt; the “attempt to collect a debt” disclosure on the first call and “from a debt collector” on later calls; a clear ask and a pause; a read-back of any arrangement; and ready lines for hardship, disputes, stop requests, lawyers and lawsuit questions. Regulation F makes the disclosures mandatory.',
    },
    {
      q: 'What is a compliant debt collection voicemail script?',
      a: 'A limited-content message under 12 CFR 1006.2(j): a business name that does not indicate debt collection, a request to reply, a person’s name and a phone number. It may add a greeting, the date and time, suggested reply times and a line that any representative can help, and nothing else. The CFPB’s example: “This is Robin Smith calling from ABC Inc. Please contact me or Jim Johnson at 1-800-555-1212.”',
    },
    {
      q: 'What can a debt collector say to someone who is not the debtor?',
      a: 'To find the consumer, a collector may give their own name, say they are confirming or correcting location information, and name their employer only if asked (12 CFR 1006.10). They must not say the consumer owes a debt, and generally contact that person only once. A spouse counts as the consumer under these rules, so a spouse can be told about the debt.',
    },
    {
      q: 'What should a collector say when a consumer disputes a debt on the phone?',
      a: 'Log the dispute, stop asking for payment and explain the written route. If the consumer disputes in writing within the validation period, which ends 30 days after they receive the validation information, collection of the disputed amount stops until verification or a judgment is sent (12 CFR 1006.38). A disputed debt must never be reported without the dispute.',
    },
    {
      q: 'What do you say when a consumer asks a debt collector to stop calling?',
      a: 'Confirm it and stop. A request to stop calling ends phone calls, though mail can continue (12 CFR 1006.14(h)). A written request to stop all contact ends it, except to say collection is ending or to give notice of a specific remedy (12 CFR 1006.6(c)). The CFPB logged 2,800 complaints in 2025 that calls continued after a stop request.',
    },
    {
      q: 'Can a debt collector say “we will sue you”?',
      a: 'Only if a lawsuit is lawful and actually intended (12 CFR 1006.18(c)(1)), and never on a debt past the statute of limitations (12 CFR 1006.26(b)). The CFPB received 2,100 complaints in 2025 about threats to sue over very old debt. Safe scripts state only the real next step on the account.',
    },
  ],
}

// All opened December 26 and 27, 2026. eCFR shows Title 12 current as of December 22, 2026.
const ECFR = 'https://www.ecfr.gov/current/title-12/chapter-X/part-1006'
export const SRC = {
  part: ECFR,
  ecfr2: `${ECFR}/subpart-A/section-1006.2`,
  ecfrSupp: `${ECFR}/appendix-Supplement%20I%20to%20Part%201006`,
  ecfr6: `${ECFR}/subpart-B/section-1006.6`,
  ecfr10: `${ECFR}/subpart-B/section-1006.10`,
  ecfr14: `${ECFR}/subpart-B/section-1006.14`,
  ecfr18: `${ECFR}/subpart-B/section-1006.18`,
  ecfr22: `${ECFR}/subpart-B/section-1006.22`,
  ecfr26: `${ECFR}/subpart-B/section-1006.26`,
  ecfr34: `${ECFR}/subpart-B/section-1006.34`,
  ecfr38: `${ECFR}/subpart-B/section-1006.38`,
  cfpb: 'https://files.consumerfinance.gov/f/documents/cfpb_2026_FDCPA_Annual_Report_12.16.26.pdf',
  rbi: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13665',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

export const meta = {
  category: 'Skills Guide',
  date: 'December 27, 2026',
  readTime: '13 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'every-script', label: 'What every script carries' },
  { id: 'first-contact', label: 'Scripts 1 to 3: first contact' },
  { id: 'payment', label: 'Scripts 4 and 5: the ask and the plan' },
  { id: 'switch-tracks', label: 'Scripts 6 to 8: switch tracks' },
  { id: 'lawyers', label: 'Scripts 9 and 10: lawyers and lawsuits' },
  { id: 'complaints', label: 'Where scripts break' },
  { id: 'pass-marks', label: 'Pass marks and practice' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]
