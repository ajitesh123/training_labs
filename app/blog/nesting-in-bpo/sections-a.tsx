import Link from 'next/link'
import { AnimatedBars, Figure } from '@/components/blog/figures'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { NestingDay } from './figures-day'
import { NestingLengths } from './figures-length'

// ------------------------------------------------------------------------------
// how long, the glide path, a nesting day, after nesting
// ------------------------------------------------------------------------------
export function HowLongSection() {
  return (
    <Section id="how-long" title="How long is the nesting period in BPO?">
      <p>
        Most sources put the nesting period at one to four weeks, and the honest answer is that the process decides. A billing queue with
        five call types nests faster than a bank’s fraud line.{' '}
        <ExtLink href={SRC.reliasourcing}>Reliasourcing</ExtLink> (November 2026) says its nesting runs one to four weeks depending on the
        account’s complexity, and <ExtLink href={SRC.piton}>PITON-Global</ExtLink> puts the Philippine norm at two to four weeks.
      </p>
      <NestingLengths />
      <p>
        The survey data says the same thing from the other side. In ProcedureFlow’s{' '}
        <ExtLink href={SRC.procedureFlow}>2021 State of Contact Center Training report</ExtLink>, nesting lasted three to four weeks at 43% of
        contact centers and five to six weeks at over 20%. ICMI’s{' '}
        <ExtLink href={SRC.icmi2006}>2006 training report</ExtLink> described typical transition training, its older name for nesting, as one to
        three weeks. Twenty years apart, the range has barely moved.
      </p>
      <p>
        Use the range to plan seats and supervisors. Do not use it to decide who leaves. An agent who meets the bar in week two should not sit
        in the nest for two more weeks, and one who has not met it in week four should not be pushed out because the calendar says so. That is
        the difference between a nesting <em>period</em> and a nesting <em>exit rule</em>, and most of this guide is about the second.
      </p>
    </Section>
  )
}

export function GlidePathSection() {
  return (
    <Section id="glide-path" title="Nesting targets, week by week: the glide path">
      <p>
        A glide path is the schedule of targets that tightens each week of nesting until it meets the floor. Three things move on it at once:
        how much handle time the agent is allowed, which call types the agent is given, and how close the support sits. The hero above shows
        one version. The <ExtLink href={SRC.wfmLabs}>WFM Labs wiki</ExtLink>, a workforce planning reference, gives example handle time
        allowances of 1.6 to 2.0 times a tenured agent’s average in week one, falling to 1.3 to 1.5 times by week three, with graduation once
        an agent is within about 130% of tenured handle time.
      </p>
      <DataTable
        columns={['Week', 'Handle time allowed', 'Call types given', 'Support on the floor']}
        rows={[
          ['1', '1.6 to 2.0x tenured AHT', 'The two or three most common, simplest calls', 'SME beside the agent, listening live'],
          ['2', '1.4 to 1.7x', 'Add holds, transfers and account changes', 'One SME or trainer to every 7 or 8 agents'],
          ['3', '1.3 to 1.5x', 'Add complaints and the rarer call types', 'Floor walker; SME on request'],
          ['Exit', 'Within about 1.3x', 'Every call type on the process', 'Team leader, about 15 or 16 agents each'],
        ]}
        note="Handle time multiples from the WFM Labs wiki (no date shown, read December 2026). Ratios from Expivia (March 2021). Call types and support steps are examples."
      />
      <p>
        Two details make the glide path work. First, quality does not glide. The QA form and the critical errors are the same on day one as on
        the floor, because a skipped identity check is just as serious from a new agent. What changes is how much help the agent gets to reach
        that bar. Second, the support thins out on purpose. On a podcast about management ratios,{' '}
        <ExtLink href={SRC.expivia}>Expivia’s CEO</ExtLink> described running about 15 or 16 agents per supervisor on the floor and cutting
        that roughly in half, to 7 or 8, for nesting. PITON-Global calls one experienced agent per new hire the ideal. Both describe the same
        idea at different budgets: the nest is the most heavily supervised seat in the building.
      </p>
      <p>
        Planning also has to assume that some of the batch will not keep pace. WFM Labs suggests holding a nesting extension pool for 10 to 15%
        of each cohort. Budget for it before the batch starts, so an extension is a plan, not a fight with the client.
      </p>
    </Section>
  )
}

export function NestingDaySection() {
  return (
    <Section id="nesting-day" title="What a nesting day should look like">
      <p>
        Weak nesting is a normal shift with a supervisor somewhere nearby. The agent takes calls, someone answers questions when a hand goes up,
        and feedback arrives as a weekly QA report. By the time a habit shows up in the report, it is in a hundred calls.
      </p>
      <p>
        Strong nesting is still mostly live calls, but it has a daily loop: one fix chosen in the morning, tried on every call, checked in a
        short side-by-side, practiced again before the shift ends, and scored against the exit rule.{' '}
        <ExtLink href={SRC.zenia}>ZeniaHR</ExtLink> recommends rostering nesting agents where subject matter experts are available and reviewing
        their quality scores daily. Here is what that can look like across one shift:
      </p>
      <NestingDay />
      <p>
        About an hour of the shift goes to coaching, practice and scoring. That hour is what makes nesting shorter, because the agent changes
        something every day instead of waiting a week to hear what went wrong. If your floor cannot spare it, nesting quietly becomes production
        with lower targets, and the extensions pile up later.
      </p>
    </Section>
  )
}

export function AfterNestingSection() {
  return (
    <Section id="after-nesting" title="What happens after nesting">
      <p>
        Graduation is not proficiency. In ProcedureFlow’s 2021 survey, only 34.2% of contact centers said agents were confident, made few if
        any errors and worked independently after training and nesting. Fewer than 10% said agents reached full proficiency within two months,
        42% said two to four months, and over a third said five to seven.
      </p>
      <p>
        The first months are also when agents leave. <ExtLink href={SRC.copc90}>COPC</ExtLink>, which publishes a customer experience standard
        for contact centers, wrote in January 2024 that call centers typically see about 70% or more of their first-year attrition within the
        first 90 days. ContactBabel’s 2026 US survey shows how unevenly that falls:
      </p>
      <Figure
        title="Share of new agents who leave within their first three months, US contact centers"
        caption="Share of responding contact centers in each band. 22% of centers lose more than a quarter of their new agents within three months; 37% report almost no early attrition."
        source="ContactBabel, The 2026 US Contact Center Decision-Makers’ Guide, 18th edition (2026)."
      >
        <AnimatedBars
          format="pct"
          max={40}
          items={[
            { label: '0 to 5% of new agents leave', value: 37 },
            { label: '6 to 10% leave', value: 28 },
            { label: '11 to 25% leave', value: 13 },
            { label: 'More than 25% leave', value: 22, highlight: true },
          ]}
        />
      </Figure>
      <p>
        The same <ExtLink href={SRC.contactBabel}>ContactBabel guide</ExtLink> found that 80% of US contact centers use transition training with
        a formal graduation after basic call handling, and 73% run a buddy or mentoring program. Nesting is close to universal. What differs is
        what happens on the other side of it. Keep the SME relationship for the first two to four weeks on the floor, keep scoring a few calls a
        week against the same form, and send agents back to short practice the moment a QA item slips. Our{' '}
        <Link href="/blog/bpo-training-program" className={LINK}>
          BPO training program
        </Link>{' '}
        guide has a batch calculator that shows where trainees drop out and how many paid training days that costs.
      </p>
    </Section>
  )
}
