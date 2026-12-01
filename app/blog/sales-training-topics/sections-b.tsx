import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { SkillGapFigure } from './figures-gaps'
import { MeetingPlanFigure, SymptomPicker } from './figures-plan'

// ------------------------------------------------------------------------------
// choosing topics, the weekly meeting plan
// ------------------------------------------------------------------------------
export function ChooseSection() {
  return (
    <Section id="choose" title="How to choose which sales training topics to run first">
      <p>
        Forty topics is a menu, not a curriculum. Salesforce’s{' '}
        <ExtLink href={SRC.salesforceStats}>2026 sales statistics</ExtLink> include two numbers that
        argue for choosing hard: 72 percent of sellers feel overwhelmed by the number of skills their
        job requires, and reps spend about 40 percent of their week actually selling. Every hour of
        training comes out of a week that is already mostly not selling.
      </p>
      <p>
        Time is limited on the training side too. Training magazine’s{' '}
        <ExtLink href={SRC.trainingMag}>2025 Training Industry Report</ExtLink> found employees
        received 40 hours of training a year on average, down from 47 the year before, and that covers
        every subject, not only sales. One hour per topic is not enough to change a Do topic, so a
        realistic quarter holds five or six of them.
      </p>
      <p>Start with what sales leaders report is weak across teams:</p>
      <SkillGapFigure />
      <p>
        Those gaps line up with the <ExtLink href={SRC.brooks}>2026 Sales Leader Report</ExtLink> from
        The Brooks Group, summarized by Training Industry in May 2026. It ranks pre-call planning
        among the top three skill deficiencies, alongside qualifying and differentiating, and it
        finds organizations overemphasize product knowledge and presentation skills while
        questioning sits lower on the priority list. In other words, teams train what is easy to put
        on slides and skip the skills that happen in conversation.
      </p>
      <p>
        Benchmarks only tell you where to look. Your own calls and CRM tell you what to train. Pick
        the symptom you see most, and let it choose the topic:
      </p>
      <SymptomPicker />
      <p>
        A weak plan picks topics from a vendor catalog or last year’s kickoff agenda. A stronger plan
        starts from one symptom you can measure, trains the two or three topics behind it for a
        quarter, and checks whether the symptom moved. The published lists from{' '}
        <ExtLink href={SRC.rain}>RAIN Group</ExtLink> and{' '}
        <ExtLink href={SRC.mindtickle}>Mindtickle</ExtLink> are good for spotting topics you forgot;
        they cannot tell you which of them your team needs this quarter.
      </p>
    </Section>
  )
}

export function MeetingPlanSection() {
  return (
    <Section id="meeting-plan" title="Sales training ideas for meetings: a 12-week plan">
      <p>
        The easiest place to run sales training is a slot you already have: the weekly sales
        meeting. Thirty minutes, one topic, most of it spent practicing. Here is the shape of each
        session and an example quarter for each team:
      </p>
      <MeetingPlanFigure />
      <p>
        Three rules keep it from turning into another slide review. Use a real call clip to open, so
        the topic is about your buyers rather than a textbook. Spend half the slot in role play, with
        reps swapping between seller and buyer. And end with a commitment each rep can test that
        week, then open the next session by asking how it went.
      </p>
      <p>
        The bottleneck is usually practice between meetings. Salesforce found Gen Z reps name lack of
        manager time as the top obstacle to effective enablement, and a manager cannot play the
        buyer for every rep every week.
      </p>
      <Disclosure />
      <p>
        This is the gap Tough Tongue AI, which publishes Training Labs, fills: reps rehearse a topic
        such as talking about price or a renewal with an AI buyer built from your own scenarios, and
        managers see scores against your rubric. Its Business plan lists 15 seats and 2,990 minutes for
        $299 a month, and individual plans start at $20 a month, per its{' '}
        <ExtLink href={SRC.ttai}>pricing page (December 2026)</ExtLink>. Use it for the repetitions;
        keep the manager for reviewing the moments that matter.
      </p>
    </Section>
  )
}
