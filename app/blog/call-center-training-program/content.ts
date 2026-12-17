import type { PostSeo } from '@/lib/blog-seo'

export const post: PostSeo = {
  slug: 'call-center-training-program',
  title: 'Call Center Training Program: Teach One Whole Call at a Time, Not One Subject at a Time',
  seoTitle: 'Call Center Training Program: One Whole Call at a Time',
  description:
    'A call center training program built around your five most common calls: a four-week outline, pass marks, costs, and what the IRS learned by trying both ways.',
  datePublished: '2026-12-17',
  faqs: [
    {
      q: 'What should a call center training program include?',
      a: 'Every new hire needs five things for each kind of call: checking who the caller is, finding the answer on screen, knowing the rule, saying it well, and writing the note. Most programs teach these as five separate subjects. A better order is to teach all five for your most common call first, let the new hire take that call live, then add the next one. Add orientation, data security and a way to hand over calls they have not learned yet.',
    },
    {
      q: 'How long should call center training last?',
      a: 'The US Bureau of Labor Statistics says customer service representatives typically get two to four weeks of on-the-job training, and several months in finance and insurance. Seismic puts most onboarding at three to six weeks. The better question is how long until the first live call. In the plan here it is day six, and the new hire keeps learning new call types in the afternoons until the end of week four.',
    },
    {
      q: 'How do you train new call center agents quickly?',
      a: 'Do not teach faster. Teach less before the first live call. Count your calls for a week, take the most common one and teach only that, from greeting to note. Route only that call to new hires. Every later call type is quicker to teach, because the greeting, the security check and the note stay the same.',
    },
    {
      q: 'What is a good training outline for a four-week call center program?',
      a: 'Week one: logins, the security check and your most common call, practiced until each person gets five in a row right. Week two: take that call live in the mornings, learn the second one in the afternoons, then start the third. Weeks three and four: add the fourth and fifth calls the same way, along with angrier versions of the earlier ones. The full outline is in the table in this article.',
    },
    {
      q: 'How much does call center training cost?',
      a: 'Wages are the big part. At the May 2025 US median of $21.53 an hour for customer service representatives, four weeks in a classroom is about $3,445 for each person before their first call. Courses cost less: in December 2026 BenchmarkPortal’s online agent certification is $349 and HDI’s customer service representative course is $449 to $999. They teach phone manners and complaint handling. They cannot teach your calls.',
    },
    {
      q: 'Is role play or simulation better for call center training?',
      a: 'In a field study published in 2008, new agents who practiced alone on a computer simulation handled live calls about 20% faster than agents whose group took turns role-playing with an instructor, with about the same accuracy. The gap in accuracy appeared on harder calls. The likely reason is simple: in the simulation everyone practiced every call, and in the role play most people watched.',
    },
  ],
}

export const meta = {
  category: 'Training Guide',
  date: 'December 17, 2026',
  readTime: '11 min read',
}

export const toc = [
  { id: 'quick-answer', label: 'Quick answer' },
  { id: 'waiting', label: 'Why week one is wasted' },
  { id: 'irs', label: 'The IRS tried both' },
  { id: 'count', label: 'Count your calls' },
  { id: 'plan', label: 'The four-week outline' },
  { id: 'lesson', label: 'How to teach one call' },
  { id: 'evidence', label: 'Watching is not practice' },
  { id: 'handover', label: 'Calls they can’t take' },
  { id: 'cost', label: 'What it costs' },
  { id: 'ai-practice', label: 'Where AI callers help' },
  { id: 'faq', label: 'FAQ' },
  { id: 'conclusion', label: 'Conclusion' },
]

// All opened December 17, 2026.
export const SRC = {
  gao20: 'https://files.gao.gov/reports/GAO-20-55/index.html',
  gaoCenters: 'https://www.govinfo.gov/content/pkg/GAOREPORTS-GGD-00-161/html/GAOREPORTS-GGD-00-161.htm',
  gaoHuman: 'https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-01-144/html/GAOREPORTS-GAO-01-144.htm',
  gao2000: 'https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-01-189/html/GAOREPORTS-GAO-01-189.htm',
  gao2001: 'https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-02-212/html/GAOREPORTS-GAO-02-212.htm',
  murthy: 'https://pubsonline.informs.org/doi/10.1287/mnsc.1070.0818',
  sauermann: 'https://jansauermann.github.io/files/CCP_Sauermann.pdf',
  bls: 'https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm',
  seismic: 'https://www.seismic.com/explainers/call-center-training/',
  nextiva: 'https://www.nextiva.com/blog/call-center-training.html',
  benchmark: 'https://www.benchmarkportal.com/call-center-agent-training-certification/',
  hdi: 'https://www.thinkhdi.com/education/courses/hdi-customer-service-representative.aspx',
  ttai: 'https://www.toughtongueai.com/pricing/',
}

export const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'
