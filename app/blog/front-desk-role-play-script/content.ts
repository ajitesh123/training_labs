import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'front-desk-role-play-script',
  title: 'Front Desk Role Play Scripts: 12 Hotel Scenarios With Lines and Pass Marks',
  seoTitle: 'Front Desk Role Play Scripts: 12 Hotel Scenarios',
  description:
    'Front desk role play scripts for 12 hotel scenarios, from lost reservations to service animals, fees and room-number callers, each with lines and pass marks.',
  datePublished: '2026-12-24',
  faqs: [
    {
      q: 'What is a front desk role play script?',
      a: 'A short written scenario for practicing one guest conversation. It has the guest’s opening line, a hidden fact that only the person playing the guest knows, the lines a strong agent would say, and two or three pass marks an observer can check. One agent plays the desk, a colleague plays the guest, and a third person scores the run against the pass marks.',
    },
    {
      q: 'What are common hotel front desk role play scenarios?',
      a: 'The conversations that happen every week and go wrong most easily: a reservation the system cannot find, the wrong room type, a guest with a service animal, a question about a mandatory fee, an incidental hold on a debit card, a change to a third-party booking, a caller asking for a guest’s room number, a visitor asking for a key, a guest locked out without ID, a missing accessible feature, a dirty bathroom, and a late checkout on a sold-out day.',
    },
    {
      q: 'How should front desk staff answer a question about a resort fee?',
      a: 'Name the fee, its amount and what it covers in plain words, then show the guest where it appeared in the total on their confirmation. If the total they were shown when booking left it out, bring in the manager on duty. Since May 12, 2025, the FTC’s Rule on Unfair or Deceptive Fees has required US hotels that advertise prices to show the total price, including mandatory fees, upfront.',
    },
    {
      q: 'What can a hotel ask a guest with a service animal?',
      a: 'If it is not obvious what the dog does, staff may ask only two questions: is the dog a service animal required because of a disability, and what work or task has it been trained to perform. Staff may not ask for documentation, ask the dog to demonstrate, or ask about the disability. Hotels may not charge a cleaning fee for hair or dander or restrict the guest to pet-friendly rooms, according to the US Department of Justice.',
    },
    {
      q: 'Should front desk staff say a guest’s room number out loud?',
      a: 'No. Write it on the key folder and point to it. UKHospitality’s guest security guidance (August 2026) lists writing room numbers instead of announcing them, and says staff should generally not confirm whether a named person is staying at the property, because a room number tells anyone listening where the guest sleeps.',
    },
    {
      q: 'How long does a hotel incidental hold take to come off a card?',
      a: 'The hotel releases it at checkout, but the bank decides when the money reappears. Marriott says most banks release holds within 3 to 7 business days and international cards can take up to 30 days; IHG says up to 30 business days depending on the bank; Hilton says within 72 hours, sometimes longer. On a debit card the hold ties up cash in the account, so tell guests before it surprises them.',
    },
  ],
}

export const meta = {
  category: 'Industry Guide',
  date: 'December 24, 2026',
  readTime: '13 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'how-to-run', label: 'How to run one' },
  { id: 'arrival', label: 'Arrival scripts' },
  { id: 'money', label: 'Fees, holds, bookings' },
  { id: 'privacy', label: 'Room numbers and keys' },
  { id: 'stay', label: 'Stay and checkout' },
  { id: 'scoring', label: 'Scoring and must-pass' },
  { id: 'schedule', label: 'How often to practice' },
  { id: 'practice', label: 'Practice between shifts' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const SRC = {
  ftcFaq: 'https://www.ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions',
  adaFaq: 'https://www.ada.gov/resources/service-animals-faqs',
  ecfr302: 'https://www.ecfr.gov/current/title-28/section-36.302',
  marriottHold: 'https://help.marriott.com/s/article/what-is-incidental-hold',
  ihgHold: 'https://www.ihg.com/content/us/en/customer-care/main/billing/authorization-hold-release',
  hiltonHold: 'https://www.hilton.com/en/hilton-honors/payment-security',
  nebraskaHold: 'https://ndbf.nebraska.gov/why-do-businesses-place-holds-debit-cards',
  expedia: 'https://www.expedia.com/lp/b/terms-of-service',
  booking: 'https://www.booking.com/customer-service.html',
  ukh: 'https://www.ukhospitality.org.uk/wp-content/uploads/2026/08/FINAL-UKHospitality-Guest-Security-Principles-and-Good-Practice.pdf',
  onet: 'https://www.onetonline.org/link/localwages/43-4081.00',
  stayntouch: 'https://www.stayntouch.com/articles/hotel-front-desk-training-scenarios',
  ttaiScenarios: 'https://www.toughtongueai.com/blog/customer-service-role-play-scenarios',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

// Median hourly wage, hotel, motel and resort desk clerks: BLS OEWS May 2025, via O*NET OnLine.
export const DESK_WAGE = 16.86

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
