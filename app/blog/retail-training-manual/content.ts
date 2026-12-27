import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'retail-training-manual',
  title: 'Retail Training Manual: What to Put in It for Sales Associates and Cashiers, With the Words and a Template',
  seoTitle: 'Retail Training Manual: What to Include, With a Template',
  description:
    'What to put in a retail training manual for sales associates and cashiers: pages by shift, the words for returns, ID checks, scams and theft, and a template.',
  datePublished: '2026-12-27',
  faqs: [
    {
      q: 'What should be in a retail training manual?',
      a: 'A start-here page, then pages in the order of a shift: opening, the floor, the till, peak hours and closing. The till pages carry the rules that cost money or break the law when they go wrong: refunds and overrides, ID checks for age-restricted products, gift card scam checks, and what to do about suspected theft. Each page says what to do, the words to say to the customer, and a pass mark a supervisor can check by watching.',
    },
    {
      q: 'How do you write a retail training manual?',
      a: 'Start from the shift, not from topics. List what a new associate must do alone on a first solo shift, give each task one page with steps, the words to use with the customer, the common mistake and a pass mark, then rewrite each store policy the way staff will say it at the counter. Test every page by watching a new hire follow it.',
    },
    {
      q: 'What ID check rule should a retail training manual include?',
      a: 'For tobacco and e-cigarettes, the federal minimum age is 21, and since September 30, 2024 the FDA has required retailers to check the photo ID of anyone under 30. Write the rule as a date that changes every day: the customer must be born on or before today’s date, 21 years ago. Alcohol and other products follow state law, so add your state’s rule to the same page.',
    },
    {
      q: 'How should cashiers handle gift card scams?',
      a: 'The FTC says anyone who demands payment by gift card is a scammer, and that scammers often stay on the phone while the victim buys the cards. Give cashiers a short, kind line: ask who the cards are for, say that no real business or government office takes payment in gift cards, and call a manager if someone on the phone is telling the customer what to do. The FTC publishes free counter signs and a cashier card.',
    },
    {
      q: 'What should retail staff do if they see shoplifting?',
      a: 'Follow the store’s loss prevention policy, which should say exactly what an associate may do alone. OSHA’s recommendations for late-night retail say training should limit workers from intervening unless enough staff or security are present, and should cover handing over money or goods without resistance in a robbery. The manual page should list what to notice, who to tell, and what never to do, such as chasing someone or blocking an exit.',
    },
    {
      q: 'Is retail training required by law?',
      a: 'Some of it is. California requires employers with five or more employees to give one hour of sexual harassment prevention training to non-supervisory staff every two years, within 30 days or 100 hours for seasonal staff hired for less than six months, and requires annual workplace violence prevention training under Labor Code section 6401.9. New York and Illinois require sexual harassment prevention training every year. Check the rules for your state and city.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 27, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'by-shift', label: 'Organize it by the shift' },
  { id: 'till', label: 'The till pages' },
  { id: 'policies', label: 'Policies in spoken words' },
  { id: 'id-check', label: 'The ID check page' },
  { id: 'gift-cards', label: 'The gift card scam page' },
  { id: 'theft', label: 'Theft and safety' },
  { id: 'law', label: 'Training the law requires' },
  { id: 'template', label: 'Template' },
  { id: 'practice', label: 'Practice the hard ones' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 27, 2026.
export const SRC = {
  disprz: 'https://disprz.ai/template/retail-training-template',
  endear: 'https://nextjs.endearhq.com/blog/retail-training',
  firsthr: 'http://firsthr.app/templates/training/training-manual-template',
  nrfReturns: 'https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025',
  nrfTheft: 'https://nrf.com/media-center/press-releases/retailers-see-fraud-schemes-evolve-as-shoplifting-declines-nrf-study-finds',
  fda: 'https://www.fda.gov/tobacco-products/retail-sales-tobacco-products/tobacco-21',
  fdaRule:
    'https://www.federalregister.gov/documents/2024/08/30/2024-19481/prohibition-of-sale-of-tobacco-products-to-persons-younger-than-21-years-of-age',
  ftcScams: 'https://consumer.ftc.gov/articles/avoiding-and-reporting-gift-card-scams',
  ftcToolkit: 'https://consumer.ftc.gov/articles/stop-gift-card-scams',
  osha: 'https://www.osha.gov/sites/default/files/publications/osha3153.pdf',
  niosh: 'https://www.cdc.gov/niosh/docs/wp-solutions/2023-121/2023-121.pdf',
  caCrd:
    'https://calcivilrights.ca.gov/wp-content/uploads/sites/32/2022/11/Sexual-Harassment-Prevention-Training-For-Employers-FAQ_ENG.pdf',
  caWpv: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=LAB&sectionNum=6401.9.',
  ny: 'https://www.ny.gov/combating-sexual-harassment-workplace/employers',
  il: 'https://dhr.illinois.gov/about-us/idhr-faqs/training-faqs.html',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
