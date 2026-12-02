import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'hospitality-training-for-hotel-staff',
  title: 'Hospitality Training for Hotel Staff: The Guest Conversations to Role-Play, and What Courses Cost',
  seoTitle: 'Hospitality Training for Hotel Staff: Role Plays and Costs',
  description:
    'Hospitality training for hotel staff: the front desk conversations to role-play, what AHLEI and other courses cost, turnover math and a walk-the-guest script.',
  datePublished: '2026-12-02',
  faqs: [
    {
      q: 'What should hospitality training for hotel staff include?',
      a: 'Three layers: property and policy knowledge, systems such as the property management system and payments, and guest conversations. Courses cover the first two well. The third, handling a room that is not ready, a billing dispute, a noise complaint or a sold-out night, needs spoken practice with feedback, ideally short role plays before shifts and a supervisor who reviews them.',
    },
    {
      q: 'How much does hotel staff training cost?',
      a: 'Published online courses are inexpensive. As of December 2026, AHLEI lists its START Certified Front Desk Representative online course and exam at $61.50 and Guest Service Gold with the CGSP exam at $60. Emerit’s 8-hour Front Desk Agent course costs $125 through ITHQ in Canada. The larger cost is staff time: hotel desk clerks earned a median $16.86 an hour in May 2025, and every new hire repeats the training.',
    },
    {
      q: 'How do you train hotel front desk staff?',
      a: 'Start with the property and the system so a new agent can check a guest in and out unaided. Then train the conversations that go wrong, one at a time: practice each out loud with a colleague playing the guest, score it on a short checklist of observable behaviors, and repeat until it passes. Pair new hires with an experienced agent before their first solo shift.',
    },
    {
      q: 'What are good role play scenarios for hotel front desk training?',
      a: 'Use the moments that happen every week: a room not ready at check-in, an upgrade offer, a disputed charge at checkout, a rate shopper on the phone, a noise complaint late at night, a declined card on a late arrival, and walking a guest to another hotel on a sold-out night. Give the person playing the guest a short brief with a goal and a hidden fact.',
    },
    {
      q: 'What does walking a guest mean in a hotel?',
      a: 'Walking is relocating a guest who holds a confirmed reservation to another hotel because the property is oversold. Industry practice is to book and pay for a comparable nearby room and provide transport. Well-run properties arrange the room before the guest arrives, tell the guest in private, apologize without blaming anyone, and bring multi-night guests back the next day.',
    },
    {
      q: 'Does training hotel staff improve guest satisfaction?',
      a: 'There is evidence that the method matters. In a Cornell Center for Hospitality Research study, front desk staff at two hotels took the same online service course. Only the hotel that added supervisor-led sessions saw staff behaviors improve, and its guest ratings rose on all five measures tracked, with a statistically significant gain in staff helpfulness.',
    },
  ],
}

export const meta = {
  category: 'Industry Guide',
  date: 'December 2, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'never-finishes', label: 'Why training never finishes' },
  { id: 'courses', label: 'Courses and what they cost' },
  { id: 'what-works', label: 'What the evidence says' },
  { id: 'conversations', label: 'Conversations by role' },
  { id: 'walk', label: 'Walking a guest' },
  { id: 'run-it', label: 'Running a 15-minute drill' },
  { id: 'plan', label: 'A four-week plan' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// BLS figures used by the figures and copy.
export const rates = {
  deskClerkMedian: 16.86, // OEWS May 2025, hotel, motel and resort desk clerks
  quitRate2025: 4.2, // JOLTS 2025 annual average, accommodation and food services, % a month
}

export const SRC = {
  oews: 'https://www.bls.gov/news.release/ocwage.t01.htm',
  jolts: 'https://www.bls.gov/news.release/jolts.t22.htm',
  joltsAug: 'https://www.bls.gov/opub/ted/2026/quits-rate-3-5-percent-in-accommodation-and-food-services-august-2026.htm',
  ahleiStart: 'https://shopahlei.servsafebrands.com/start-cfdr-online-course-and-exam',
  ahleiGold: 'https://shopahlei.servsafebrands.com/guest-service-gold-golden-opportunities-online-course-and-exam-second-edition',
  ahleiList: 'https://shopahlei.servsafebrands.com/training-and-certification/resourcetype/online-training,recertification',
  ahleiOps: 'https://shopahlei.servsafebrands.com/hospitality-manager-hotel-operations-online-course',
  ahleiCerts: 'https://www.ahlei.org/lodging/certifications',
  emerit: 'https://www.ithq.qc.ca/en/training-courses-and-certifications/front-desk-agent',
  ahi: 'https://atlantahospitalityinstitute.thinkific.com/courses/hotel-training',
  cornell: 'https://business.cornell.edu/news/2019/02/05/customer-satisfaction-technology/',
  cornellPaper: 'https://ecommons.cornell.edu/entities/publication/242b41e5-bb01-4c53-abdc-3e302e491d49',
  walkPrep: 'https://hospitalitylawyer.com/wp-content/uploads/2019/01/Walking-guests.pdf',
  walkTalk: 'https://hospitalitylawyer.com/wp-content/uploads/2026/09/Walking-guests-Part-II.pdf',
  nyt: 'https://www.nytimes.com/2019/02/18/business/hotels-overbooked-walking-travel.html',
  costar: 'https://www.costar.com/article/1992652780/how-to-walk-guests-when-a-hotel-is-overbooked',
  absorb: 'https://www.absorbai.com/resources/articles/hotel-staff-training-for-every-role',
  stayntouch: 'https://www.stayntouch.com/articles/hotel-front-desk-training-scenarios',
  frontline: 'https://frontlinepg.com/blog/hotel-front-desk-training-how-role-play-boosts-confidence-and-sales',
  ttai: 'https://www.toughtongueai.com/pricing/',
}
