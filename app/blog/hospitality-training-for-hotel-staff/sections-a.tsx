import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { SupervisorSessionsFigure, TrainingTreadmill } from './figures-evidence'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// why training never finishes, courses and costs, what the evidence says
// ------------------------------------------------------------------------------
export function NeverFinishesSection() {
  return (
    <Section id="never-finishes" title="Why hotel staff training never finishes">
      <p>
        Because the people keep changing. The Bureau of Labor Statistics’{' '}
        <ExtLink href={SRC.jolts}>turnover survey</ExtLink> puts the 2025 average monthly quits rate in
        accommodation and food services at 4.2%, against 2.2% across private industry. It eased to{' '}
        <ExtLink href={SRC.joltsAug}>3.5% in August 2026</ExtLink>, still the highest of any industry
        BLS reported that month. The group includes restaurants, so your hotel may run higher or lower,
        but the shape is the same everywhere: a front desk team is always partly new.
      </p>
      <p>
        The job itself is large and modestly paid. BLS counted 261,420{' '}
        <ExtLink href={SRC.oews}>hotel, motel and resort desk clerks</ExtLink> in May 2025, with a median
        wage of $16.86 an hour. Every new one has to learn the rates, the system, the policies and, hardest
        of all, what to say when a guest is tired, angry or wrong. Here is how that adds up over a year.
      </p>
      <TrainingTreadmill />
      <p>
        With the example inputs, a 12-person desk replaces about six agents a year and spends roughly 360
        hours and $6,100 in wages teaching the same job again, about nine full-time weeks. That is a
        floor: it leaves out benefits, overtime to cover open shifts and the guest moments that go badly
        while someone is still learning.
      </p>
      <p>
        The practical conclusion is about format, not budget. Training that has to be repeated six times
        a year must be cheap to repeat: a short course for knowledge, a buddy for the system, and short
        spoken drills for the conversations. Our{' '}
        <Link href="/blog/bpo-training-program" className={LINK}>
          BPO training program guide
        </Link>{' '}
        deals with the same problem in contact centers, where new agents move through a supervised
        nesting period before they take calls alone.
      </p>
    </Section>
  )
}

export function CoursesSection() {
  return (
    <Section id="courses" title="Hotel training courses and what they cost">
      <p>
        Off-the-shelf courses for line staff are inexpensive. The American Hotel and Lodging Educational
        Institute (AHLEI) publishes its prices; these are the ones a hotel training a front desk is most
        likely to buy, as listed in December 2026.
      </p>
      <Figure
        title="Published price per learner, online hotel courses (USD)"
        caption="List prices for one learner; AHLEI offers quantity discounts. Emerit’s Front Desk Agent course ($125 in Canadian dollars through ITHQ) is left out of the chart because it is priced in another currency."
        source="AHLEI shop (December 2026); Atlanta Hospitality Institute course page (December 2026)."
      >
        <AnimatedBars
          format="usd2"
          items={[
            { label: 'Hotel front desk training (Atlanta Hospitality Institute)', value: 14.99 },
            { label: 'De-escalation and active threat response (AHLEI)', value: 23.5 },
            { label: 'Guest Service Gold with CGSP exam (AHLEI)', value: 60 },
            { label: 'START Front Desk Representative with exam (AHLEI)', value: 61.5, highlight: true },
            { label: 'Hospitality Manager: Hotel Operations (AHLEI)', value: 80.5 },
          ]}
        />
      </Figure>
      <DataTable
        columns={['Course', 'Price (Dec 2026)', 'What it covers']}
        rows={[
          [<ExtLink key="s" href={SRC.ahleiStart}>AHLEI START Certified Front Desk Representative</ExtLink>, '$61.50, online course and exam', 'Line-level skills and 16 key tasks; English, Spanish or Mandarin; certification exam'],
          [<ExtLink key="g" href={SRC.ahleiGold}>AHLEI Guest Service Gold</ExtLink>, '$60, online course and CGSP exam', 'Five service elements, including recovery; exam is 30 multiple-choice questions, 70% to pass'],
          [<ExtLink key="d" href={SRC.ahleiList}>AHLEI De-Escalation and Active Threat Response</ExtLink>, '$23.50 per learner', 'Individual online course'],
          [<ExtLink key="o" href={SRC.ahleiOps}>AHLEI Hospitality Manager: Hotel Operations</ExtLink>, '$80.50', 'For managers: 2.5 hours, 8 modules across departments'],
          [<ExtLink key="e" href={SRC.emerit}>Emerit Front Desk Agent (via ITHQ)</ExtLink>, '$125 (Canadian dollars)', '8 hours online, 10 modules, built on Canada’s national occupational standard'],
          [<ExtLink key="a" href={SRC.ahi}>Atlanta Hospitality Institute front desk course</ExtLink>, '$14.99', 'Self-paced course from arrival to night audit'],
        ]}
      />
      <p>
        Notice what is missing from every row: a person playing the guest and telling the agent how the
        reply landed. The courses teach knowledge and check it with quizzes, which is the right job for a
        course. The Guest Service Gold exam, for example, is multiple choice. None of them can tell you
        whether your new agent sounds calm when a guest says “I never touched the minibar.” That part is
        yours, and it costs staff time rather than course fees.
      </p>
    </Section>
  )
}

export function WhatWorksSection() {
  return (
    <Section id="what-works" title="What the evidence says about training front desk staff">
      <p>
        The most useful study for a hotel trainer is a small one. Researchers at the{' '}
        <ExtLink href={SRC.cornellPaper}>Cornell Center for Hospitality Research</ExtLink> gave front desk
        staff at two hotels under the same management the same online service course. At one hotel, that
        was all. At the other, staff and their supervisors also met to review the material together.
      </p>
      <SupervisorSessionsFigure />
      <p>
        As the <ExtLink href={SRC.cornell}>Cornell summary</ExtLink> reports, the blended hotel improved on
        all three staff behaviors measured, and its guests’ ratings rose on all five satisfaction measures,
        with a statistically significant gain in staff helpfulness. Among guests at that hotel who reported
        a problem during their stay, satisfaction with how it was resolved rose significantly after the
        training. The online-only hotel saw no change in the staff behaviors.
      </p>
      <p>
        It is one study at two hotels, so treat it as a direction rather than a law. But it matches what
        practitioners describe. Absorb’s{' '}
        <ExtLink href={SRC.absorb}>hotel training guide (October 2026)</ExtLink> tells managers to have
        new hires practice complaint responses out loud, in pairs, before a guest brings one up, and{' '}
        <ExtLink href={SRC.frontline}>Frontline Performance Group</ExtLink> recommends running role plays
        in pre-shift meetings and tailoring them to each agent’s weak spot. The course is the cheap part.
        The supervisor’s attention is what moves the guest scores.
      </p>
    </Section>
  )
}
