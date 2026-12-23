import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { BatchFunnelFigure } from './figures-batch'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// nesting, attrition, measurement, AI practice
// ------------------------------------------------------------------------------
export function NestingSection() {
  return (
    <Section id="nesting" title="Nesting: set an exit rule, not an end date">
      <p>
        Nesting is the bridge between the classroom and the floor. New agents take real calls,
        chats or emails with softer targets while a trainer, subject matter expert or team leader
        listens and coaches.{' '}
        <ExtLink href={SRC.reliasourcing}>Reliasourcing</ExtLink> describes the usual pattern for new
        hires (November 2026): simpler contacts first, harder ones as confidence grows, and feedback
        on communication, accuracy and system navigation.
      </p>
      <p>
        The design choice that matters most is how agents leave nesting. A weak program ends
        nesting on a date: three weeks are up, so the batch moves to production. A stronger one
        ends it on evidence. <ExtLink href={SRC.zenia}>ZeniaHR</ExtLink> describes the common rule:
        agents move to production once they meet the process’s quality threshold for a set number
        of days. Write that rule down before the batch starts, for example “QA at or above the
        client target on 15 scored calls across five consecutive days,” and let each agent exit
        when they meet it. Our guide to{' '}
        <Link href="/blog/nesting-in-bpo" className={LINK}>
          nesting in BPO
        </Link>{' '}
        sets out a week-by-week glide path, a full exit rule and what to do when an agent misses it.
      </p>
      <p>Four habits make nesting work:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Staff it like a shift that matters.</strong> ZeniaHR recommends rostering nesting
          agents where subject matter experts are available, not on the thinnest night shift.
        </li>
        <li>
          <strong>Review quality daily,</strong> not weekly. A habit caught on day two costs one
          coaching conversation; caught on day twelve, it is in a hundred calls.
        </li>
        <li>
          <strong>Send agents back to practice, not just to listen.</strong> If an agent keeps
          missing the hold procedure, the fix is five mock calls on that call type tonight, then
          back on the floor.
        </li>
        <li>
          <strong>Track the batch, not just the person.</strong> If most of a batch misses the same
          QA item, the classroom taught it badly, and the next batch needs the fix.
        </li>
      </ul>
    </Section>
  )
}

export function AttritionSection() {
  return (
    <Section id="attrition" title="Attrition, and what a batch really costs">
      <p>
        Every BPO training plan has to assume people will leave, during training and after it.
        The published benchmarks put contact center agent attrition near 40 percent a year, with
        wide spread by country and by how attrition is counted.
      </p>
      <Figure
        title="Annual contact center agent attrition, by source and region"
        caption="Definitions differ between surveys: CCAP’s 45 percent adds voluntary and involuntary exits, and the others count turnover their own way. Read the bars as a range, not a league table."
        source="NICE, Managing the Modern Contact Center (2025, 2024 data), via CIB.O (September 2026); CCAP and Willis Towers Watson survey of about 145 member organizations (2022 data), via CIB.O; ContactBabel US Contact Center Decision-Makers’ Guide (2024 edition), via Call Force Global (March 2026)."
      >
        <AnimatedBars
          format="pct"
          max={50}
          items={[
            { label: 'Philippine contact centers, 2022', value: 45, note: 'CCAP' },
            { label: 'EMEA contact centers, 2024', value: 41, note: 'NICE' },
            { label: 'Contact center agents, 2024', value: 39, note: 'NICE', highlight: true },
            { label: 'North America, 2024', value: 36, note: 'NICE' },
            { label: 'US contact centers, mean, 2023', value: 31, note: 'ContactBabel' },
          ]}
        />
      </Figure>
      <p>
        The trend is improving but the pressure is not gone. <ExtLink href={SRC.cibo}>CIB.O</ExtLink>{' '}
        notes that Philippine contact centers ran 60 to 70 percent attrition historically, and that
        NICE’s figure fell from 49 percent in 2023 to 39 percent in 2024. Yet in{' '}
        <ExtLink href={SRC.verint}>Verint’s 2026 survey</ExtLink> of 1,000 agents, 31 percent said
        they were likely to leave their role within six months. For India, no current primary
        industry-body figure exists: <ExtLink href={SRC.actigy}>Actigy’s September 2026 review</ExtLink>{' '}
        found only secondary estimates of 23 to 40 percent.
      </p>
      <p>
        Attrition during training is the expensive kind, because you pay for the classroom days of
        people who never take a paid call. The calculator below shows how quickly losses at each
        gate inflate the real cost of every agent who reaches the floor.
      </p>
      <BatchFunnelFigure />
      <p>
        With the example inputs, 25 hires become 17 agents on the floor, and each of them took
        about 43 paid trainee-days against a 35-day schedule, 22 percent more than planned. Two
        levers move that number most: fewer people leaving the classroom, which is mostly about
        hiring and the first week’s experience, and fewer certification failures, which is mostly
        about how much scored practice trainees got before the test.
      </p>
    </Section>
  )
}

export function MeasureSection() {
  return (
    <Section id="measure" title="How to measure a BPO training program">
      <p>
        Measure every batch on the same five numbers, and compare across batches, trainers and
        sites. Each one points to a different fix.
      </p>
      <DataTable
        columns={['Measure', 'How to count it', 'If it is low, look at']}
        rows={[
          ['Classroom completion', 'Hires who finish classroom ÷ hires on day one', 'Hiring profile, first-week experience, shift fit'],
          ['First-attempt certification', 'Pass on first try ÷ those who sat the test', 'Scored mock calls per call type before the test'],
          ['Days to exit nesting', 'Days until the QA exit rule is met, per agent', 'Which QA items keep failing; nesting staffing'],
          ['Early QA', 'Average QA in weeks one to four of production', 'Call types that were never practiced'],
          ['90-day survival', 'Batch members still on the floor at day 90', 'Floor support, schedule, team leader coaching'],
        ]}
      />
      <p>
        If you are building the plan for the first 90 days as a whole, our{' '}
        <Link href="/blog/sales-onboarding-checklist" className={LINK}>
          sales onboarding checklist
        </Link>{' '}
        uses the same idea of an owner and a gate for every step, and it carries over to service
        and collections processes with little change. For collections teams, our{' '}
        <Link href="/blog/collections-agent-training" className={LINK}>
          collections agent training guide
        </Link>{' '}
        adds the calling rules and a four-week practice plan.
      </p>
    </Section>
  )
}

export function AiPracticeSection() {
  return (
    <Section id="ai-practice" title="Where AI roleplay fits in BPO training">
      <Disclosure />
      <p>
        AI roleplay solves the volume problem in mock calls. An AI customer, written from your call
        drivers and scored on your QA form, can take a trainee through the same billing complaint
        twenty times without a trainer on the other end. Trainers then spend their hours where
        they matter: reviewing the recordings that failed, and coaching the item that keeps being
        missed.
      </p>
      <p>
        It does not replace nesting. Only real customers bring real accents, real background noise
        and real account histories, and only a human SME next to a new agent can step in on a call
        that is going wrong. Use AI customers to get trainees to the certification test with the
        repetitions done, and to send nesting agents back for targeted practice on one call type.
      </p>
      <p>
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, which publishes Training Labs, is one
        option: as of November 2026 the Business plan is $299 a month for 15 seats and 2,990
        pooled minutes, and there are 25 free minutes to try a scenario first. Our guide to{' '}
        <Link href="/blog/ai-roleplay-pricing" className={LINK}>
          AI roleplay pricing
        </Link>{' '}
        explains how per-minute and per-seat plans compare for a training batch.
      </p>
    </Section>
  )
}
