import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { EvaluationCalendar } from './figures-calendar'
import { WhatAPilotCanShow } from './figures-levels'

// ------------------------------------------------------------------------------
// what a pilot can prove, the evaluation questions, the data plan
// ------------------------------------------------------------------------------
export function CanProveSection() {
  return (
    <Section id="what-it-can-prove" title="What can a small training pilot prove?">
      <p>
        Less than most sponsors hope. The National Center for Complementary and Integrative Health, part of the NIH, defines a pilot as
        a small-scale test of the methods and procedures you plan to use at a larger scale. Its{' '}
        <ExtLink href={SRC.nccih}>guidance on pilot studies</ExtLink> says the goal is not to test whether an intervention works, but to
        find out whether the approach is feasible and acceptable: can you recruit people, will they stay, will they do what they are asked,
        and can it be delivered as designed. It warns against reporting “preliminary efficacy” from a pilot, partly because at that stage
        you do not yet know whether you implemented the thing correctly.
      </p>
      <p>
        A training pilot fits that description exactly. Twelve reps for 30 days can tell you whether people start, whether they keep
        going without being chased, and whether a manager can support it in the time they have. It can give you an early signal on skill.
        It cannot tell you whether win rate or ramp time will move, and a report that claims it can will be picked apart by the first
        skeptic in the room.
      </p>
      <p>
        The Kirkpatrick model, the most common way to frame training results, gives the honest structure. Its four levels are reaction,
        learning, behavior and results. <ExtLink href={SRC.kirkpatrick}>Kirkpatrick Partners</ExtLink> recommends starting the design from
        level 4, the business result, and measuring reaction with pulse checks during launch rather than a survey at the end. It also
        counts role plays as a valid way to measure level 2, which matters for practice tools.
      </p>
      <WhatAPilotCanShow />
      <p>
        So write the report with headings that say what was measured and what was not. “Feasibility: measured. Learning: early signal.
        Behavior and results: not measured in this pilot; first check at six months.” Saying it in writing protects you when someone
        asks on day 31 what the pilot did for revenue.
      </p>
    </Section>
  )
}

export function QuestionsSection() {
  return (
    <Section id="questions" title="Which questions should a training pilot evaluation answer?">
      <p>
        The <ExtLink href={SRC.treasury}>Australian Treasury’s guide to evaluating pilot programs</ExtLink> (July 2025) groups pilot
        questions into four areas: implementation, evidence of promise, feasibility and scalability. It was written for government
        programs, but the four areas map cleanly onto a training tool or a new training program.
      </p>
      <DataTable
        columns={['Area', 'The question for a training pilot', 'Example measure']}
        rows={[
          ['Implementation', 'Did people get the practice we planned, in the way we planned it?', 'Sessions per person per week against the plan; share of invited who started'],
          ['Feasibility', 'Will people keep doing it without being chased?', 'Share still practicing in week 4; reasons for stopping'],
          ['Evidence of promise', 'Is there an early change in skill, beyond what would have happened anyway?', 'Rubric score on a fixed scenario, start and end, against a comparison team'],
          ['Scalability', 'Could we run this for everyone, and what would it cost?', 'Admin and manager hours per week; cost per person at full size; IT and privacy sign-off'],
        ]}
        note="Areas from the Australian Treasury, Evaluating pilot programs (last updated 3 July 2025). Questions and measures adapted for training pilots."
      />
      <p>
        The Education Endowment Foundation’s <ExtLink href={SRC.eef}>pilot report template</ExtLink> (2024) ends its list of research
        questions with a useful one: is the intervention ready to be evaluated in a trial? For a training tool, that becomes “is it ready
        for a wider rollout with a proper measure of results?” A pilot that answers yes to that is a success even if the skill change was
        small, because it earned the right to a fair test.
      </p>
      <p>
        Keep the list to six or eight questions, and tie each one to a decision. If no answer to a question would change what you do next,
        drop it. If you agreed success criteria before the pilot started, as our{' '}
        <Link href="/blog/pilot-success-criteria" className={LINK}>
          pilot success criteria guide
        </Link>{' '}
        recommends, each criterion becomes one question here, with its threshold already written.
      </p>
    </Section>
  )
}

export function DataPlanSection() {
  return (
    <Section id="data-plan" title="The data plan: what to collect, and when">
      <p>
        The Treasury guide calls this the monitoring and evaluation matrix. For each question it lists the indicator, how it is defined,
        the baseline and its source, the target, the collection method, how often you collect it and who is responsible. In a training
        pilot, that fits on one table.
      </p>
      <DataTable
        columns={['Measure', 'Source', 'When', 'Owner']}
        rows={[
          ['Rubric score on one fixed scenario, both teams', 'Recordings, scored blind', 'Day 0 and day 30', 'Pilot lead'],
          ['Started a first session', 'Tool log', 'Week 1', 'Admin'],
          ['Sessions per person against plan', 'Usage export', 'Every Friday', 'Manager'],
          ['Relevance pulse: “like your real calls?”', 'One-question pulse', 'Weeks 1 and 2', 'Pilot lead'],
          ['Barriers to practice', 'Manager note', 'Every Friday', 'Manager'],
          ['Setup, admin and review hours', 'Timesheet', 'Weekly', 'Admin, manager'],
          ['Practice without reminders', 'Usage export', 'Day 60', 'Manager'],
          ['Cost at full size', 'Vendor quote, hours above', 'Day 30', 'Finance'],
        ]}
        note="Example plan. Fields follow the Treasury guide’s monitoring and evaluation matrix."
      />
      <EvaluationCalendar />
      <p>
        Two habits make the data usable. First, take the baseline before anyone touches the tool, for both teams. A baseline taken in
        week 2 already includes the tool. Second, read the weekly numbers every Friday and act on them. The Treasury guide stresses
        feedback loops during delivery rather than a verdict at the end: if half the team has not started by day 10, fixing the calendar
        then is worth more than reporting it on day 30.
      </p>
      <Disclosure />
      <p>
        If the pilot is an AI roleplay tool, much of this already sits in the tool’s logs. <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>
        , which publishes this site, keeps a transcript and an analysis of each practice session, so usage and scores come from records
        rather than from what people remember. Whatever you test, ask every vendor in week one how you will get the numbers per person, in
        a file you can recompute. A dashboard screenshot is not evidence you can check.
      </p>
    </Section>
  )
}
