import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { DesireGap, RewriteBuilder } from './figures-evidence'

// ------------------------------------------------------------------------------
// why people hold back, what changes between peers, the five moves
// ------------------------------------------------------------------------------
export function WhySection() {
  return (
    <Section id="why-we-skip" title="Why people hold back feedback from coworkers">
      <p>
        Most people sit on feedback for a coworker far longer than they would like to admit. It feels like it is not your place,
        it might sour the relationship, and they probably do not want to hear it anyway. That last belief is usually wrong.
      </p>
      <p>
        Abi-Esber, Abel, Schroeder and Gino tested it in{' '}
        <ExtLink href={SRC.abiEsber}>five experiments with 1,984 people</ExtLink>, published in 2022. In every one, would-be
        givers underestimated how much others wanted constructive feedback, and the more consequential the feedback, the bigger
        the gap. A pilot field study set the tone: only 2.6% of people told a survey administrator that they had food or
        lipstick on their face.
      </p>
      <DesireGap />
      <p>
        The fix the researchers found is a single question. Givers who first asked themselves “if I were this person, would I
        want to know?” rated the other person’s desire for feedback higher and were more likely to speak up, as the{' '}
        <ExtLink href={SRC.apaRelease}>American Psychological Association’s summary</ExtLink> puts it. In the final experiment,
        a public-speaking contest with money at stake, speakers who got less constructive feedback improved less. Silence has a
        cost, and the person paying it is your coworker.
      </p>
    </Section>
  )
}

export function PeerSection() {
  return (
    <Section id="peer" title="How feedback to a coworker differs from a manager’s feedback">
      <p>
        Most feedback advice is written for managers. A manager can set expectations, tie them to a review and follow up with
        consequences. You can do none of that with a peer. What you have instead is a shared piece of work and the effect their
        behavior has on you. Build everything on those two things.
      </p>
      <DataTable
        columns={['', 'Manager to employee', 'Coworker to coworker']}
        rows={[
          ['Standing', 'Can set the standard', 'Can only describe the effect'],
          ['The ask', 'An expectation: “I need this by Friday”', 'A request: “Could you send it by 4?”'],
          ['Permission', 'Usually implied by the role', 'Worth asking for: “Can I share something?”'],
          ['Follow-up', 'One-to-ones, reviews', 'A check-in you both agree to'],
          ['If nothing changes', 'Consequences', 'Say you will raise it, then raise it'],
        ]}
      />
      <p>
        One warning applies to both. In Kluger and DeNisi’s{' '}
        <ExtLink href={SRC.kluger}>1996 meta-analysis of 607 effect sizes</ExtLink>, feedback improved performance on average
        but made it worse in over one third of cases. Their explanation: feedback works less well the more it pulls attention
        toward the person and away from the task. “You’re disorganized” is about the self. “The deck reached me at 9:40” is
        about the task. Stay on the task. If you manage people too, our{' '}
        <Link href="/blog/role-play-exercises-for-managers" className={LINK}>
          role play exercises for managers
        </Link>{' '}
        cover the version with authority.
      </p>
    </Section>
  )
}

export function MovesSection() {
  return (
    <Section id="five-moves" title="The five moves: how to give feedback to a coworker">
      <p>
        Versions of this structure appear everywhere, from MIT’s{' '}
        <ExtLink href={SRC.mit}>Context, Behavior, Impact, Next steps</ExtLink> to the{' '}
        <ExtLink href={SRC.eth}>Situation, Behaviour, Impact, Request</ExtLink> guide at ETH Zurich. For a peer, add a question
        at each end: one to ask permission, one to hear their side.
      </p>
      <ol className="list-decimal space-y-3 pl-6">
        <li>
          <strong>Ask first.</strong> “Have you got five minutes about Tuesday’s deck?” You cannot require a peer to listen, so
          ask. It also gives them a second to get ready. Culture Amp’s research found that feedback someone had asked for was{' '}
          <ExtLink href={SRC.cultureAmp}>16% more likely to be effective</ExtLink>, so any time they invite it, take the chance.
        </li>
        <li>
          <strong>Name one moment.</strong> A time, a place, what they said or did. Not “always”, not a list of five things. One
          moment is hard to dispute; a pattern sounds like a verdict.
        </li>
        <li>
          <strong>Say the effect.</strong> What it did to you, the customer or the shared work: “I couldn’t check the numbers.”
          This is the part that makes it your business.
        </li>
        <li>
          <strong>Make a request.</strong> Something specific they could do next time, phrased as a question or an offer. “Could
          you send it by 4 the day before?”
        </li>
        <li>
          <strong>Ask how they see it.</strong> “How does that sound?” or “Is something making that hard?” They often know a
          cause you do not, like finance sending numbers late.
        </li>
      </ol>
      <RewriteBuilder />
      <p>
        Two small habits make the moves land. Say it soon, within a day or two, while you both remember the details. And say
        why you are raising it. In Yeager and colleagues’{' '}
        <ExtLink href={SRC.yeager}>2014 experiments on “wise feedback”</ExtLink>, students whose critical comments came with a
        note about high standards and the teacher’s belief that they could meet them were more likely to revise their essays.
        Between peers that sounds like: “I’m raising it because this account matters and I want us both to look good on it.”
      </p>
    </Section>
  )
}
