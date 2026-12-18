import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { RequiredGrid } from './figures-grid'
import { IfThenPlanner } from './figures-plan'
import { WhereTheyStop } from './figures-stop'
import { HeardVsUsed } from './figures-survey'

// ------------------------------------------------------------------------------
// where people stop, the busy excuse, the manager, required vs optional, smaller tasks
// ------------------------------------------------------------------------------
export function WhereSection() {
  return (
    <Section id="where-they-stop" title="Where do employees stop?">
      <p>
        Pull the report for one assignment and look at the people who did not finish. They did not all stop in the same place, and the place
        tells you the fix. Someone who never opened the course has a different problem from someone who opened it, watched four minutes and
        closed the tab.
      </p>
      <WhereTheyStop />
      <p>
        The weak response treats every one of these as a motivation problem and sends the same reminder to everyone. The reminder reaches the
        person who could not open the course on a shared terminal, the person who already knows the material, and the person with three
        customers waiting. None of them is helped by it.
      </p>
      <p>
        A stronger response starts with the dull checks.{' '}
        <ExtLink href={SRC.maxit}>Maxit’s December 2026 guide</ExtLink> lists them well: did the person actually get the assignment, could they
        open it on the device they use at work, did anyone give them time, and did the system record the finish. Fix those before you talk about
        motivation. Then look at where the rest of the group stalls, and fix that one step.
      </p>
    </Section>
  )
}

export function BusySection() {
  return (
    <Section id="too-busy" title="Why do employees say they are too busy?">
      <p>
        Because they usually are. In <ExtLink href={SRC.ispring}>iSpring’s 2026 survey</ExtLink> of training and HR professionals, 81% said
        employees explain skipped training by being too busy. The next most common reason, at 32%, was that they already know the material.
      </p>
      <HeardVsUsed />
      <p>
        Look at what employers do about it. The most common motivator in the same survey was a certificate of completion, used by 40%. Only 21%
        held one-to-one conversations about why the training mattered, and 8% still used penalties. A certificate is fine as a souvenir. It
        does nothing for the actual complaint, which is that the training sits on top of a full week.
      </p>
      <p>
        So the first fix is a calendar fix. Put a short, named slot in the working week, during paid time, and say what it replaces. “Do this
        by Friday” is not a plan for someone who is on the phones all day. “Tuesday, 9:45 to 9:55, instead of the first ten minutes of call
        prep” is.
      </p>
    </Section>
  )
}

export function ManagerSection() {
  return (
    <Section id="manager" title="The manager decides more than the course does">
      <p>
        A 2025 Harvard Business School working paper,{' '}
        <ExtLink href={SRC.hbs}>Training within Firms</ExtLink>, followed training across three companies in Latin America: a car maker, a
        quick-service restaurant chain and a retailer. Each company designed its training centrally, so the offer was the same from one store or
        unit to the next. Participation was not. It varied with the middle manager. Managers whose teams trained more focused on developing the
        whole team and on employee well-being, while managers whose teams trained less focused on their individual high performers. Teams under
        the first kind also had lower absenteeism during a period of organizational change.
      </p>
      <p>
        That matches what most of us have seen. The same course gets finished in one branch and ignored in the next, and the difference is
        whether the branch manager ever brings it up. The manager does not need to teach anything. They need to ask, regularly and in public,
        and then listen to the answer.
      </p>
      <p>
        For practice-based training, the cheapest version is one question at the Friday team meeting: “Play me your best attempt from this
        week.” Thirty seconds of audio, once a week, tells every rep that the practice is seen. It also gives the manager something real to
        coach, which is the habit our{' '}
        <Link href="/blog/sales-coaching-framework" className={LINK}>
          weekly sales coaching framework
        </Link>{' '}
        is built around.
      </p>
    </Section>
  )
}

export function RequiredSection() {
  return (
    <Section id="required" title="Should training be required or optional?">
      <p>
        The research does not give a single answer, and the reason is useful. In a study of{' '}
        <ExtLink href={SRC.salamon}>311 trainees across eight companies</ExtLink>, published in 2021, people who took part more voluntarily
        were more motivated to use what they learned and used more of it. A supervisor’s support helped everyone, but it mattered most when the
        training was less voluntary.
      </p>
      <RequiredGrid />
      <p>
        A <ExtLink href={SRC.jong}>2025 study</ExtLink> added a distinction: for soft skills, such as handling a difficult conversation, the
        authors recommend voluntary participation; for hard skills, such as a new system or a compliance rule, mandatory participation worked
        better. If you must require a soft-skill program, they suggest raising people’s sense that they can do it and making sure their
        manager knows what support to give.
      </p>
      <p>
        In practice: required is fine when there is a real rule behind it. Required with a silent manager is the combination that produces a
        good-looking completion rate and nothing else.
      </p>
    </Section>
  )
}

export function SmallerSection() {
  return (
    <Section id="smaller" title="Make the task smaller than the excuse">
      <p>
        A 45-minute module has to compete with everything else in a person’s day, and it loses. A ten-minute task that starts at a moment
        which already happens every week does much better, and there is good evidence for why.
      </p>
      <p>
        Psychologists call it an implementation intention: a plan written as “if this happens, then I will do that.” A{' '}
        <ExtLink href={SRC.gollwitzer}>2006 meta-analysis of 94 tests</ExtLink> found a medium to large effect on whether people reached
        their goals (d = .65), and the{' '}
        <ExtLink href={SRC.nci}>authors’ summary for the US National Cancer Institute</ExtLink> reports a similar effect on simply getting
        started (d = .61). The plan works because the cue does the remembering for you.
      </p>
      <IfThenPlanner />
      <p>
        Two details make it work at work. First, the cue must be something that happens without anyone’s willpower: the stand-up ending, the
        lunch break, the last hour on Friday. Second, the task has to fit before anyone needs you. One role play fits. “Complete module three”
        does not. The{' '}
        <ExtLink href={SRC.nsw}>NSW Behavioural Insights Unit</ExtLink> recommends the same if-then plans for applying training, along with
        training buddies who check in on each other.
      </p>
    </Section>
  )
}
