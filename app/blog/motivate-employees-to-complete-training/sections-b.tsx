import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { MinutesCheck } from './figures-minutes'

// ------------------------------------------------------------------------------
// rewards, what to count, the four-week plan, AI practice
// ------------------------------------------------------------------------------
export function RewardsSection() {
  return (
    <Section id="rewards" title="Do rewards help people finish training?">
      <p>
        They help people finish, which is not quite the same thing. A{' '}
        <ExtLink href={SRC.tiIncentives}>Training Industry article</ExtLink> made the point years ago: incentives for completion encourage a
        focus on ending the training. People race to the last slide. If you want to reward something, the same article suggests tying the
        reward to a shown skill instead of a finished program.
      </p>
      <p>
        Here is the difference in a sales team. A weak version: a gift card for everyone who completes the objection-handling course by the end
        of the month. Most people finish, half of them on the last evening with the sound off. A stronger version: reps who pass the
        objection role play at the agreed mark get the next batch of inbound leads. Now the course is a step toward something they wanted
        anyway, and the only way to the reward is through the skill.
      </p>
      <p>
        The best rewards are not prizes at all. They are things the job already offers: taking live calls, a new territory, a bigger account, a
        shift on the team that handles complaints. Make the training the door to one of them.
      </p>
    </Section>
  )
}

export function MeasureSection() {
  return (
    <Section id="measure" title="What to count instead of completions">
      <p>
        Completion rate is the most common training metric. In the iSpring survey, 66% of employers named it, ahead of employee performance
        (51%) and pass or fail rates (44%). It is easy to pull and easy to report upward. For anything that is a skill, it is also the number
        most likely to mislead you, as the team of twelve at the top of this page shows: 75% complete, two people able to do it.
      </p>
      <DataTable
        columns={['Count', 'How', 'What a low number means']}
        rows={[
          ['Started', 'Opened it at least once ÷ assigned', 'Time or access. Fix the calendar and the login before anything else.'],
          ['Finished', 'Reached the end ÷ started', 'The piece is too long, or the middle is dull. Cut it.'],
          ['Came back', 'Made a second attempt ÷ finished', 'Finishing was the goal. Add a pass mark.'],
          ['Passed', 'Reached the pass mark ÷ assigned', 'The real number. Report this one upward.'],
        ]}
        note="Count each one for a single assignment, such as the pricing objection role play, not for a whole catalog."
      />
      <p>
        The pass mark is what turns practice into a measure. It does not need to be elaborate: four or five things a good attempt must
        include, each one required. Our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          sales role play rubric
        </Link>{' '}
        has templates you can copy. If the passed number is low while started and finished look healthy, you have learned something important,
        and you learned it before a customer did.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A four-week plan to get training done">
      <p>
        Pick one assignment that matters, not the whole catalog. Then run this for four weeks and look at the four numbers at the end.
      </p>
      <DataTable
        columns={['Week', 'Do this', 'Who']}
        rows={[
          ['1', 'Run the dull checks: who got it, who can open it. Book two 10-minute slots a week in everyone’s calendar.', 'Trainer, with each manager'],
          ['1', 'Each person writes one if-then plan: the moment and the task.', 'Each person, five minutes'],
          ['2', 'Cut the training into pieces that fit a slot. Set a pass mark with four or five required parts.', 'Trainer'],
          ['2 to 4', 'At the Friday meeting, the manager asks to hear one attempt. Thirty seconds, every week.', 'Each manager'],
          ['3', 'Tie passing to something people want: live calls, new leads, the next territory.', 'Sales leader'],
          ['4', 'Report started, finished, came back and passed. Fix the step with the biggest drop.', 'Trainer'],
        ]}
      />
      <p>
        Four weeks is enough to see whether people come back for a second try, which is the habit you are trying to build. It is not enough
        to know whether the skill holds on real calls months later. For that, keep the Friday question going and read our guide to{' '}
        <Link href="/blog/why-sales-training-fails" className={LINK}>
          why sales training fades
        </Link>
        , which covers the follow-up after week four.
      </p>
    </Section>
  )
}

export function AiPracticeSection() {
  return (
    <Section id="ai-practice" title="Where AI practice partners fit">
      <Disclosure />
      <p>
        Practice is the part of training that most often gets skipped, for a plain reason: a role play needs a second person, and booking one
        is harder than watching a video. An AI practice partner removes that step. A rep can run the pricing call at 9:45 on a Tuesday without
        asking anyone, and try again at 9:52 when the first attempt goes badly.
      </p>
      <p>
        It also helps with a quieter reason people avoid practice: nobody likes failing in front of the team. A first attempt alone, followed by
        the best attempt played at the Friday meeting, is much easier to start.
      </p>
      <p>
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> is one option: reps talk to an AI customer built from your own scenarios and get
        scored against your rubric. Two short sessions a week use fewer minutes than people expect.
      </p>
      <MinutesCheck />
      <p>
        You do not need a tool to start. A colleague playing the customer, or a recorded voice prompt in a general assistant, works for the
        first month. What matters is the slot in the calendar, the pass mark and the Friday question. If you are deciding whether to buy, run
        it as a small test first; our{' '}
        <Link href="/blog/pilot-success-criteria" className={LINK}>
          30-day pilot plan
        </Link>{' '}
        shows how to set the success criteria before you start.
      </p>
    </Section>
  )
}
