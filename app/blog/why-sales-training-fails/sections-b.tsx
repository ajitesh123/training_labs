import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { FollowUpHours } from './figures-math'
import { GapFinder, SpacedStudy } from './figures-study'

// ------------------------------------------------------------------------------
// evidence, timing, the plan, practice tools
// ------------------------------------------------------------------------------
export function EvidenceSection() {
  return (
    <Section id="evidence" title="What makes sales training stick?">
      <p>
        Skills do not have to fade. Paul Taylor and colleagues pooled 117 studies of training built on watching a model,
        practicing and getting feedback.{' '}
        <ExtLink href={SRC.taylor}>What people knew declined over time, but their skills and on-the-job behavior held steady or improved</ExtLink>
        . That is close to the opposite of the slide, and a likely reason is the practice with someone watching. The same review
        found what helped skills reach the job, and each finding is something you can schedule.
      </p>
      <DataTable
        columns={['What helped', 'Where it comes from', 'What to do on Monday']}
        rows={[
          ['Managers were trained too', 'Taylor and others, 2005, 117 studies', 'Run a half-day for managers before reps see anything'],
          ['Trainees wrote some of the practice scenarios', 'Same review', 'Ask each rep to bring one call that went badly, and practice that'],
          ['Good and bad examples, not only good', 'Same review', 'Play one weak and one strong clip of the same moment'],
          ['Goals, plus consequences at work', 'Same review', 'Put the behavior on the scorecard used in one to ones'],
          ['Training days spread out', 'Kauffeld and Lehmann-Willenbrock, 2010, 64 bank staff', 'Split two days into four half-days with selling in between'],
          [
            'Recalling instead of rereading',
            'Roediger and Karpicke, 2006, students',
            'Replace the recap deck with three questions, answered from memory',
          ],
        ]}
      />
      <p>
        The bank study is worth a closer look, because it tested a real sales course and looked at revenue. Half the staff
        took six training days in a row. The other half took the same six days one at a time, with four to seven days of
        normal work in between.
      </p>
      <SpacedStudy />
      <p>
        It is one small study at one company, so do not promise your CFO an eleven-point swing. But spreading the same days
        out need not cost more in training fees, and it gives people a chance to try things on customers and come back with
        questions.
      </p>
    </Section>
  )
}

export function TimingSection() {
  return (
    <Section id="timing" title="When should you follow up after sales training?">
      <p>
        It is tempting to follow up the next morning, when reps still remember everything, or next quarter, when there is
        finally time. Memory research suggests something in between, and the right gap gets longer the longer the skill has to last.
      </p>
      <GapFinder />
      <p>
        Follow-up should also be a test, not a reminder. In a 2006 experiment, students who tried to recall a passage three
        times <ExtLink href={SRC.roediger}>remembered 61% of it a week later</ExtLink>. Students who reread it remembered
        40%, although they had been through it about 14 times. For product facts and prices, that means a short quiz from
        memory. For a conversation, it means a cold role play: no notes, no warm-up, a buyer they have not met. If the rep
        stumbles, good. You found out on a Tuesday, with nobody’s deal at stake.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="An eight-week sales training reinforcement plan">
      <p>
        This plan is for one to three behaviors, not a whole methodology. It starts before the training, because the two
        cheapest fixes, choosing a target and preparing managers, are only available then.
      </p>
      <DataTable
        columns={['When', 'Reps', 'Managers', 'Check']}
        rows={[
          ['Two weeks before', 'Send in one call that went badly', 'Learn the behavior, do it, and score the same recording until they agree', 'Count the behavior in five calls per rep. This is your baseline'],
          ['Training', 'Say it at least five times, against a buyer who pushes back', 'Attend, and play the buyer', 'Every rep does it once without notes'],
          ['Week 1', 'Use it on real calls. Expect the dip', 'Ask every rep, “Where did it feel strange?”', 'Each rep names one awkward moment'],
          ['Week 2', 'Cold role play, no notes, 15 minutes', 'Review one real clip per rep, fix one sentence', 'Who needs a shorter gap?'],
          ['Weeks 3 and 4', 'Practice on their own lost calls', 'One clip per rep per week', 'Count again in week 4'],
          ['Weeks 5 to 7', 'Harder buyers: rushed, skeptical, two people at once', 'Move time to the reps who have not got it yet', 'Reps who pass twice can stop'],
          ['Week 8', 'One full call, scored', 'Count five calls per rep and compare with the baseline', 'Keep, change or drop. Then choose the next behavior'],
        ]}
      />
      <p>
        If the week 4 count has not moved, do not add reminders. Go back to the six checks and find out which link broke.
        Reps who can do it in practice but not on calls are telling you something about the job, not about the training.
      </p>
      <FollowUpHours />
      <p>
        When managers say they have no time, this is the number to show them. With eight reps and a partner who is not the
        manager, it is a little over an hour a week. Our{' '}
        <Link href="/blog/sales-coaching-framework" className={LINK}>
          sales coaching framework
        </Link>{' '}
        fits the clip review into a one to one they already hold. To connect the count to money, use the method in{' '}
        <Link href="/blog/sales-training-roi" className={LINK}>
          sales training ROI
        </Link>
        .
      </p>
      <p>
        One caution from the 1979 article. Rackham described a Xerox branch of 35 salespeople that went from 48 calls per
        order to 24 after its managers started coaching, and climbed from 16th of 17 branches to first. Then he pointed out
        that an independent study put at least five of those places down to other causes. Keep a baseline, and be as careful
        with your good results.
      </p>
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="Who plays the buyer for eight weeks?">
      <Disclosure />
      <p>
        The plan needs someone to play the buyer 64 times for a team of eight. Peers are fine for the first two weeks. After
        that they know the lines and go easy on each other. Managers do it well, and the figure above shows what it does to
        their week. If reps stop turning up once the novelty wears off, our guide on{' '}
        <Link href="/blog/motivate-employees-to-complete-training" className={LINK}>
          how to motivate employees to complete training
        </Link>{' '}
        shows how to find the step where they stop.
      </p>
      <p>
        This is the part <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> is for. You describe the buyer, including the ones
        from calls your reps lost, and write the behavior into the rubric. Reps practice by voice when it suits them, and the
        manager sees the scores and picks a clip to talk about. In December 2026 it starts with 25 free minutes. Starter is
        $20 a month for 150 minutes, enough for one rep to do ten sessions, and Business is $299 a month for 15 seats. It
        will not choose the right behavior or fix a pay plan that punishes it. Those are links one and two, and they are
        yours.
      </p>
    </Section>
  )
}
