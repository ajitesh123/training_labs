import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { EscalationLadder, RolePlayScorer } from './figures-practice'

// ------------------------------------------------------------------------------
// role plays, pushback, escalation, practice
// ------------------------------------------------------------------------------
export function RolePlaysSection() {
  return (
    <Section id="role-plays" title="Six giving-feedback role play scenarios, with pass marks">
      <p>
        Knowing the five moves and saying them to a real person are different skills. The second one only comes from saying it
        out loud, to someone who pushes back. Run these in threes: one person gives the feedback, one plays the coworker from a
        hidden card, and one observes with the pass marks. Each round takes about five minutes, then rotate.
      </p>
      <RolePlayScorer />
      <DataTable
        columns={['Scenario', 'Coworker’s hidden card', 'The mark people miss']}
        rows={[
          ['Talks over you in meetings', 'Thinks they were keeping time; has not noticed', 'Describing the effect (the risk never got raised), not calling it rude'],
          ['Handoffs arrive incomplete', 'Their lead told them to close tickets faster', 'Asking what makes it hard, which surfaces the real cause'],
          ['Took credit for shared work', 'Believes they said “we”', 'A request about next time, not a demand for a correction email'],
          ['An error minutes before a client call', 'Nervous, rehearsing', 'Saying it at all, fast, with an offer to fix it'],
          ['A more senior peer brushes you off', 'Overloaded; liked the idea', 'Treating it as a misunderstanding, not a slight'],
          ['Praise for covering your call', 'Wonders if anyone noticed', 'Naming exactly what they did, not “thanks for everything”'],
        ]}
        note="Example scenarios with made-up names. Write your own from real moments, with the details changed."
      />
      <p>
        The hidden card is what makes the exercise work. In real life, your coworker almost always has a reason you do not know
        about. A good opening leaves room for it to come out; a weak one forces them to defend themselves instead.
      </p>
    </Section>
  )
}

export function PushbackSection() {
  return (
    <Section id="pushback" title="What to say when a coworker pushes back">
      <p>
        Expect one of five replies. None of them means the feedback failed. The goal is to stay on the one moment and the
        request without arguing about who is a better colleague.
      </p>
      <DataTable
        columns={['They say', 'What is going on', 'A passing reply']}
        rows={[
          ['“You do it too.”', 'Evening the score', '“You might be right, and I’d like to hear about it after. For now, can we sort out the handoffs?”'],
          ['“I was slammed that week.”', 'A real reason, or a shield', '“That makes sense. What would make the 4 PM time work on a busy week?”'],
          ['“That’s not what happened.”', 'Different memory of the moment', '“Tell me how you saw it.” Then return to the effect, which is yours to describe.'],
          ['Silence', 'Processing, or hurt', 'Wait five seconds. Then: “I know that’s not fun to hear. What do you think?”'],
          ['“Fine.” (flat)', 'Agreement without buy-in', '“I’d rather we agree on something that works for you. Is 4 realistic?”'],
        ]}
      />
      <p>
        If the talk gets heated, stop. “Let’s pick this up tomorrow” is a passing reply too. And if the feedback comes back the
        other way, take it the way you asked them to: thank them, ask for the moment, and say what you will try. For the
        hardest version of these talks, the Tough Tongue AI team’s{' '}
        <ExtLink href={SRC.ttaiFormula}>feedback formula for difficult conversations</ExtLink> is a useful companion.
      </p>
    </Section>
  )
}

export function NothingChangesSection() {
  return (
    <Section id="nothing-changes" title="What to do when nothing changes">
      <p>
        One conversation does not always fix a habit. Give it two honest tries before going over their head, and tell them
        before you do. Going to a manager first, for a work habit, turns a fixable problem into a trust problem.
      </p>
      <EscalationLadder />
      <p>
        The exception matters. Harassment, discrimination, threats, safety risks and anything illegal are not feedback topics.
        Write down what happened and when, and take it to your manager or HR the same day. You do not owe anyone a private
        conversation first.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice giving feedback before the real conversation">
      <p>
        Rehearse the first two sentences out loud. Most feedback conversations go wrong in the opening, when nerves turn “can I
        share something” into “we need to talk”. Three ways to practice, from cheapest up:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Say it to a mirror or a voice memo.</strong> Time it. If the moment, effect and request take more than 30
          seconds, cut.
        </li>
        <li>
          <strong>A friend playing the coworker.</strong> Give them the hidden card and ask them to push back with one of the
          five replies above.
        </li>
        <li>
          <strong>Team practice.</strong> Run the six scenarios in threes at a team meeting. Our{' '}
          <Link href="/blog/soft-skills-training-for-employees" className={LINK}>
            soft skills training guide
          </Link>{' '}
          has an observer sheet that works for this.
        </li>
      </ul>
      <p>
        If there is nobody to practice with, an AI coworker can play the part. In{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, you can describe the situation and the hidden card, rehearse the
        talk by voice, and get the transcript marked against the five moves. It starts with 25 free minutes, then $20 a month
        for 150 minutes on the Starter plan (pricing page, January 2027).
      </p>
      <Disclosure />
    </Section>
  )
}
