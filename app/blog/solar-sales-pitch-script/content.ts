import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'solar-sales-pitch-script',
  title: 'Solar Sales Pitch Script for 2026: Door, Phone, Kitchen Table and Follow-Up, Word for Word, Without the Tax Credit',
  seoTitle: 'Solar Sales Pitch Script 2026: Door, Phone and Table',
  description:
    'A solar sales pitch script for 2026: word-for-word lines for the door, the phone call, the kitchen table and the follow-up, plus the line each must include.',
  datePublished: '2026-12-29',
  faqs: [
    {
      q: 'What is a good solar sales pitch?',
      a: 'A good solar sales pitch has four parts, each with one goal: the door gets a bill and a time when everyone who decides is home, the phone call confirms the appointment, the kitchen table shows two numbers (today’s bill and the system price with no federal credit in it), and the follow-up answers questions without pressure. Each part also has one line the rep must say, such as who is selling on a phone call or the cancellation deadline at the signature.',
    },
    {
      q: 'What do you say when knocking on doors for solar?',
      a: 'Say who you are and that you are a private solar company, not the utility. Ask if they own the home and roughly what their summer bill is. Then offer a short appointment where you show their real numbers from a year of bills, with everyone who decides present. Do not quote savings at the door, and do not argue with a no: ask what makes it a poor fit, thank them and leave a card.',
    },
    {
      q: 'Can solar reps still mention the federal tax credit in 2026?',
      a: 'Not as a benefit for the homeowner. The IRS says the Residential Clean Energy Credit is not available for property placed in service after December 31, 2025. With a lease or a power purchase agreement, the FTC notes that tax credits and incentives go to the system’s owner, not the homeowner. Show any state or utility incentive in writing, and leave the federal credit out of the price.',
    },
    {
      q: 'What must a solar sales rep say at the start of a phone call?',
      a: 'Under the FTC’s Telemarketing Sales Rule, an outbound sales call must disclose promptly who the seller is, that the purpose of the call is to sell, and what is being sold. Calls to a home must fall between 8:00 a.m. and 9:00 p.m. local time unless the person agreed otherwise, and a number on the National Do Not Call Registry needs written permission or an established business relationship, such as an inquiry in the last 90 days.',
    },
    {
      q: 'How long does a homeowner have to cancel a solar contract?',
      a: 'For a sale made at the home for $25 or more, the FTC’s Cooling-Off Rule gives the buyer until midnight of the third business day to cancel, and the seller must tell the buyer about that right out loud at signing as well as in writing. Business days exclude Sundays and federal holidays. California gives buyers aged 65 or older five business days and requires the state’s solar disclosure document on the front page of every solar contract.',
    },
    {
      q: 'How long should a solar sales pitch be?',
      a: 'As a working guide: under a minute at the door, ten to fifteen minutes on the phone, and about an hour at the kitchen table, plus time for questions. These are our recommendations, not rules. What matters more is that each part ends with its goal met: a booked time with everyone who decides, a confirmed appointment, a price the homeowner can repeat back, and a cancellation date they know.',
    },
  ],
}

export const meta = {
  category: 'Skills Guide',
  date: 'December 29, 2026',
  readTime: '13 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'four-moments', label: 'The four moments' },
  { id: 'door', label: 'The door script' },
  { id: 'phone', label: 'The phone script' },
  { id: 'table', label: 'The kitchen table script' },
  { id: 'signature', label: 'At the signature' },
  { id: 'follow-up', label: 'The follow-up' },
  { id: 'practice', label: 'How to practice it' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 29, 2026.
export const SRC = {
  irs: 'https://www.irs.gov/credits-deductions/residential-clean-energy-credit',
  ftcSolar: 'https://consumer.ftc.gov/articles/solar-power-your-home',
  ftcScams: 'https://consumer.ftc.gov/consumer-alerts/2024/08/how-avoid-getting-burned-solar-or-clean-energy-scams',
  cooling: 'https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-429',
  tsr: 'https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.4',
  tsrDefs: 'https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-310/section-310.2',
  eiaPrice: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a',
  eiaUse: 'https://www.eia.gov/tools/faqs/faq.php?id=97&t=3',
  energySage: 'https://www.energysage.com/local-data/solar-panel-cost/',
  cpucGuide:
    'https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/demand-side-management/customer-generation/california-solar-consumer-protection-guide',
  cslb: 'https://cslb.ca.gov/Consumers/Solar_Requirements.aspx',
  caBusinessDay: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1689.5',
  pvwatts: 'https://pvwatts.nrel.gov/',
  coldOpen: 'https://getcoldopen.com/blog/solar-sales-pitch-script',
  knockRoute: 'https://knockroute.com/blog/solar-sales-scripts-routes-tools.html',
  ecanvasser: 'https://www.ecanvasser.com/blog/door-to-door-solar-sales',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// EIA average residential use (2022) and October 2026 residential prices, cents per kWh.
export const AVG_KWH = 899
export const STATE_PRICES = [
  { state: 'Hawaii', cents: 49.68 },
  { state: 'California', cents: 32.78 },
  { state: 'Massachusetts', cents: 30.94 },
  { state: 'New York', cents: 28.59 },
  { state: 'U.S. average', cents: 18.64 },
  { state: 'Texas', cents: 16.17 },
  { state: 'Arizona', cents: 15.46 },
  { state: 'Florida', cents: 15.38 },
  { state: 'North Dakota', cents: 13.42 },
]
