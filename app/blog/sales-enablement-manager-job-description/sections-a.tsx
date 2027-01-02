import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { MeasuresUsed, PayBands } from './figures-data'

// ------------------------------------------------------------------------------
// what the role does, the template, how to measure it, what it pays
// ------------------------------------------------------------------------------
export function WhatTheyDoSection() {
  return (
    <Section id="what-they-do" title="What does a sales enablement manager do?">
      <p>
        A sales enablement manager builds and runs what helps sellers sell: onboarding, training and certification, the playbook
        and sales content, and the tools reps use, then measures whether any of it changed results. They do not carry a quota.
        The scope is wide. In SBI’s{' '}
        <ExtLink href={SRC.sbiScale}>February 2025 research with the Revenue Enablement Society</ExtLink>, 87% of enablement teams
        were expected to cover seven or more roles for the commercial team, and only 39% had enough people to give each one
        dedicated headcount.
      </p>
      <p>
        That is why the job description matters more than usual. A posting that lists every duty attracts people who are good
        at a little of everything and owns nothing in particular. A posting that names the few results you need, and what the
        person may and may not decide, tells the right candidate this is their job. If you are still deciding whether you need
        the role at all, our comparison of{' '}
        <Link href="/blog/sales-enablement-vs-sales-training" className={LINK}>
          sales enablement vs sales training
        </Link>{' '}
        has a one-hour test for it.
      </p>
    </Section>
  )
}

const TEMPLATE: { label: string; text: string }[] = [
  { label: 'Reports to', text: 'VP of Sales. Location: [remote, hybrid or on-site, with city].' },
  { label: 'Pay', text: '$[minimum] to $[maximum] base, plus [bonus %] tied to the measures below.' },
  { label: 'Why this role exists', text: 'We hire about 12 sellers a year, and new account executives take 7 months to close their first deal. We want that at 5 months within a year, without lowering win rates.' },
  { label: 'Who you support', text: '24 account executives, 8 SDRs and 4 sales managers, selling [product] to [buyer].' },
  { label: 'What you own', text: 'New-hire onboarding and certification. Quarterly certification on discovery and our top three objections. The sales playbook and content library. Launch training for new products and pricing.' },
  { label: 'What you don’t own', text: 'Weekly coaching belongs to sales managers; you equip them. The CRM and reporting belong to RevOps. Positioning belongs to product marketing.' },
  { label: 'How we’ll measure you', text: 'Time to first closed deal for new AEs (today 7 months, target 5). First-attempt certification pass rate (not measured today; you set the baseline in 60 days). Reported monthly to the VP of Sales.' },
  { label: 'Your first 90 days', text: 'Day 30: you have heard 40 calls and sat with every manager. Day 60: a new onboarding plan and a pass-rate baseline. Day 90: the first certification cohort is scored.' },
  { label: 'What you can decide', text: 'Change the onboarding plan and retire content without sign-off. Spend up to $10,000 a year on tools; above that, the VP decides with you.' },
  { label: 'Must have', text: 'You have built training that changed a sales result and can show the before and after. You can run a spoken role play and score it fairly. You are comfortable with a spreadsheet.' },
  { label: 'Nice to have', text: 'You have carried a quota. You know [our CRM]. You have run a content library.' },
  { label: 'How we’ll interview', text: 'A 30-minute screen, a 60-minute structured interview on results, a 60-minute work sample in which you design and run a certification for one objection, and time with two sales managers.' },
]

export function TemplateSection() {
  return (
    <Section id="template" title="Sales enablement manager job description template">
      <p>
        Copy the template below and replace the example numbers with your own. It is written for a made-up software company with
        32 sellers, the kind of team that usually hires its first enablement manager. Every line does one of three jobs: says what
        winning looks like, draws a boundary, or tells the candidate how they will be tested. The example at the top of this post
        shows the same posting written the usual way, line by line.
      </p>
      <div className="border-2 border-ink bg-sheet shadow-[6px_6px_0_var(--color-ink)]">
        <p className="border-b-2 border-ink bg-paper px-4 py-2.5 font-mono text-[14px] font-bold uppercase text-ink">
          Job description: Sales Enablement Manager
        </p>
        <dl className="divide-y-2 divide-dashed divide-ink/20">
          {TEMPLATE.map((t) => (
            <div key={t.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
              <dt className="tl-mono text-[11px] font-semibold text-ink-2">{t.label}</dt>
              <dd className="text-[15px] leading-relaxed text-ink">{t.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p>
        Two lines do most of the work. <strong>What you don’t own</strong> stops the role from becoming the place every stray
        sales task lands, and gives the new hire a sentence to point to when it starts happening. <strong>How we’ll measure
        you</strong> with today’s number is the line candidates notice most, because it shows the company already knows where it
        stands. If you do not have the baseline, say so and make setting it the first deliverable, as the template does for the
        pass rate.
      </p>
    </Section>
  )
}

export function MeasuresSection() {
  return (
    <Section id="measures" title="How to measure a sales enablement manager">
      <p>
        Measurement is where enablement is weakest. In the{' '}
        <ExtLink href={SRC.sbi}>SBI and Revenue Enablement Society benchmarks</ExtLink> of 134 US sales organizations (February
        2025), 89% of enablement teams had measurement and analytics in scope, but only 44% rated themselves good at it. The
        posting is the cheapest place to fix that, because it forces you to choose the measures before anyone is hired.
      </p>
      <MeasuresUsed />
      <p>
        Quota attainment is the most used measure, at 78%, but a new enablement manager cannot move it alone and it takes a year
        to show. Training completion, used by 74%, shows attendance rather than skill. Write two measures into the posting
        instead: one outcome for new hires, such as time to first sale, and one leading measure that moves within weeks, such as
        first-attempt certification pass rate. Both need today’s number next to them. For the scoring behind a pass rate, our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        gives anchors you can copy.
      </p>
    </Section>
  )
}

export function PaySection() {
  return (
    <Section id="pay" title="Sales enablement manager salary: the range to post">
      <p>
        <ExtLink href={SRC.salaryCom}>Salary.com</ExtLink> puts the average US base at $120,292 as of 1 December 2026, with the
        middle half of the market between $111,503 and $130,218. <ExtLink href={SRC.glassdoor}>Glassdoor</ExtLink>, from 259
        salaries as of October 2026, shows a base range of $98,000 to $157,000 and a median total pay of $160,000 once bonus is
        added. The <ExtLink href={SRC.sec}>Sales Enablement Collective</ExtLink>, which surveys practitioners, reports a median
        manager base of $122,000 (May 2026).
      </p>
      <PayBands />
      <p>
        Post the range, even where you do not have to. In California,{' '}
        <ExtLink href={SRC.caLabor}>Labor Code section 432.3</ExtLink> requires employers with 15 or more employees to include the
        pay scale in every job posting, and the EU’s new pay transparency rules require the starting pay or range in the vacancy
        notice or before the interview, as the{' '}
        <ExtLink href={SRC.euExplained}>European Commission explains (June 2026)</ExtLink>. A range also filters candidates before
        the screen, which saves both sides an hour. Most of this role’s pay is base, but say what the bonus is tied to: the
        Collective found that 73% of enablement professionals receive a bonus or commission on top of base.
      </p>
    </Section>
  )
}
