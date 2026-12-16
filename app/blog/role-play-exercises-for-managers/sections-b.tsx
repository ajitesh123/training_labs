import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { WhoseConversation } from './figures-handoff'
import { SupervisorTrial } from './figures-trial'

// ------------------------------------------------------------------------------
// sentences for HR, the score sheet, the evidence, practice tools
// ------------------------------------------------------------------------------
export function NotYoursSection() {
  return (
    <Section id="not-yours" title="The sentences that are not yours to handle">
      <p>
        Most exercise lists stop at feedback and conflict. They leave out a quieter moment, when an employee says something in passing
        that the law takes seriously and the manager says “no worries, feel better.”
      </p>
      <WhoseConversation />
      <p>
        None of these people said anything legal. In the United States they do not have to. The EEOC says an employee can ask for a change
        at work in <ExtLink href={SRC.eeocAda}>“plain English”</ExtLink>, without mentioning the disability law. The Department of Labor
        says the same about <ExtLink href={SRC.dol}>asking for family or medical leave</ExtLink> for the first time. And the EEOC tells
        employers to require managers to <ExtLink href={SRC.eeocHarassment}>respond to harassment or report it</ExtLink> to someone who
        can.
      </p>
      <p>A manager does not need to know the law to get this right. They need three sentences, and they need to have said them out loud before:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>“Thank you for telling me.”</li>
        <li>“I want to get this right, so I’m going to speak to HR today.”</li>
        <li>“You’ll hear from one of us by tomorrow.”</li>
      </ul>
      <p>
        And one they must not say: “What exactly is wrong with you?” Run the quiet sentence exercise with a weak version first, where the
        manager nods and moves on. It is uncomfortable to watch, and people remember it.
      </p>
    </Section>
  )
}

export function ScoreSection() {
  return (
    <Section id="score" title="Four lines for the observer to mark">
      <p>
        Scoring sheets for managers tend to reward kindness. In the same set of 199 role plays, among those that had scoring criteria,{' '}
        <ExtLink href={SRC.virtualspeech}>71% scored listening or asking questions and 35% scored setting clear expectations</ExtLink>. If
        you only score listening, you train managers to have lovely conversations in which nothing is decided.
      </p>
      <p>These four lines balance it. Each is a yes or a no, so nobody has to defend a 3 out of 5.</p>
      <DataTable
        columns={['Line', 'Yes looks like', 'No looks like']}
        rows={[
          ['The slips match', 'The employee wrote the same fact, decision or date', '“They said I’m doing well, mostly”'],
          ['It came in the first minute', '“The answer today is no”', 'Weather, weekend, workload, then the news'],
          ['One real question', '“What changed this month?” followed by silence', '“You do understand, right?”'],
          ['A date', '“Let’s look at it together on the 30th”', '“Let’s keep an eye on it”'],
        ]}
        note="Our sheet. For a longer rubric with point scales, see the guide linked below."
      />
      <p>
        If you need points and levels, for a certification or a promotion panel, our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric
        </Link>{' '}
        has a template you can adapt. For weekly practice, four lines are plenty.
      </p>
    </Section>
  )
}

export function EvidenceSection() {
  return (
    <Section id="evidence" title="Does role play make better managers?">
      <p>
        The study that convinced many people is nearly fifty years old. Gary Latham and Lise Saari took 40 first-line supervisors and
        put them at random into two groups. One was trained and the other had to wait.
      </p>
      <SupervisorTrial />
      <p>
        The weekly session was simple. Supervisors{' '}
        <ExtLink href={SRC.latham2003}>watched a short film of someone handling the situation well</ExtLink>, such as dealing with a
        complaint or taking disciplinary action, and then role-played it themselves. The{' '}
        <ExtLink href={SRC.latham}>gains were still there a year later</ExtLink>, and when the second group was trained it caught up.
      </p>
      <p>
        It was one company and 40 men, so do not build a budget on it. But copy its shape: one conversation a week, see it done, do it
        yourself, for about two months. That is a long way from a one-day workshop, and it costs less.
      </p>
      <DataTable
        columns={['Week', 'Exercises', 'What to look for']}
        rows={[
          ['1', 'The late report, played badly and then well', 'The slips match by the second try'],
          ['2', 'The star who interrupts, the former teammate', 'No compliment before the point'],
          ['3', 'No to a raise, the missed promotion', 'The no or the news in the first minute'],
          ['4', 'The quiet sentence, the resignation', 'A second question, and a call to HR the same day'],
          ['5 to 8', 'Conversations people bring from their own teams', 'Each person names the day they will have the real one'],
        ]}
        note="One 21-minute session a week. The plan is ours, shaped by the two studies above."
      />
    </Section>
  )
}

export function PracticeToolsSection() {
  return (
    <Section id="practice-tools" title="When there is nobody to practice with">
      <Disclosure />
      <p>
        Threes work well at headquarters. They are harder for a store manager with one assistant, or for someone who has the
        conversation tomorrow at nine and has only tonight to prepare.
      </p>
      <p>
        An AI employee can stand in. With <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink> you write the hidden card, choose how hard the
        employee pushes back, and put your four lines in the rubric. Ask it to finish by telling you, in one sentence, what it heard. In
        December 2026 it starts with 25 free minutes, Starter is $20 a month for 150 minutes, and Business is $299 a month for 15 seats.
      </p>
      <p>
        Keep real names and health details out of any practice tool, this one included. And do not let it replace the group entirely. A
        colleague who has known you for years will notice the thing you always do, and a machine meeting you for the first time will not.
      </p>
    </Section>
  )
}
