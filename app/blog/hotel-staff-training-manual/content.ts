import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'hotel-staff-training-manual',
  title: 'Hotel Staff Training Manual: What to Put in It, Page by Page, With a Template',
  seoTitle: 'Hotel Staff Training Manual: Contents and a Template',
  description:
    'A hotel staff training manual built from one-page task cards by role: what to put in it, the training the law requires, a sign-off sheet and a free template.',
  datePublished: '2026-12-24',
  faqs: [
    {
      q: 'What should be in a hotel staff training manual?',
      a: 'A start-here page, a short set of shared pages every role reads (fire and evacuation, chemicals, reporting an injury, guest privacy, when to call a manager), then one-page task cards for each role: front desk, housekeeping, food and beverage, maintenance and night audit. Each card holds the steps, the words to say to the guest, the common mistake and a pass mark. A sign-off sheet at the back records who was observed doing each task.',
    },
    {
      q: 'How long should a hotel training manual be?',
      a: 'One page per task, and only the tasks a role does. In the example manual in this guide, every role reads seven shared cards plus eight to ten of its own, so a new housekeeper reads about 17 pages on day one instead of a 200-page binder. Reference material such as full brand standards can live elsewhere and be linked.',
    },
    {
      q: 'What training is required by law for hotel employees?',
      a: 'In the US, OSHA requires hazard communication training on the chemicals in a work area at initial assignment and whenever a new chemical hazard is introduced, and where an emergency action plan is required the employer must review it with each employee when first assigned. Some states and cities add more: California requires at least 20 minutes of human trafficking awareness training within six months of starting and every two years for staff likely to meet victims, Los Angeles has required 5.5 hours of training for room attendants since December 1, 2025, Washington requires training before an employee works alone and every year, and New Jersey requires panic devices for staff who work alone in guest rooms.',
    },
    {
      q: 'How do you write an SOP for a hotel?',
      a: 'Give each task its own page with the same parts in the same order: a title and number, one line on why it matters, who does it and who checks it, when it happens, what you need, numbered steps with one action each, the words to say to the guest, the most common mistake, and a pass mark a supervisor can check by watching.',
    },
    {
      q: 'How do you know a new hotel employee is fully trained?',
      a: 'Watch them do the task. A sign-off sheet tracks each task through five stages: read the card, watched someone do it, did it with help, did it alone, and signed off by a supervisor who saw it done to the pass mark. A quiz shows what someone remembers; only an observed sign-off shows they can do it with a guest in front of them.',
    },
    {
      q: 'How often should a hotel training manual be updated?',
      a: 'Whenever something it describes changes: a new cleaning chemical, a change to the emergency plan, a new property management system or a new local rule. OSHA ties hazard communication training to new chemical hazards and emergency plan reviews to plan changes, so those pages have built-in triggers. Give every page an owner and a review date, and check the whole manual at least once a year.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 24, 2026',
  readTime: '12 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'by-role', label: 'Organize it by role' },
  { id: 'task-card', label: 'One task, one page' },
  { id: 'words', label: 'The words pages' },
  { id: 'law', label: 'Training the law requires' },
  { id: 'sign-off', label: 'Sign-off sheet' },
  { id: 'template', label: 'Template' },
  { id: 'keep-current', label: 'Keeping it current' },
  { id: 'practice', label: 'Practice the words' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

export const SRC = {
  hazcom: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200',
  eap: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.38',
  caTrafficking: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=12950.3',
  calOsha: 'https://www.dir.ca.gov/Title8/3345.html',
  laOrdinances: 'https://wagesla.lacity.gov/hotel-worker-ordinances',
  njPanic: 'https://www.nj.gov/labor/worker-protections/panicbutton.shtml',
  waTraining: 'https://apps.leg.wa.gov/wac/default.aspx?cite=296-137-030',
  stayntouch: 'https://www.stayntouch.com/articles/write-front-office-training-manual',
  hotelify: 'https://hotelify.bg/en/guides/hotel-sop-template',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
