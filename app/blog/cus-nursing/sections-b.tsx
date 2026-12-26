import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { TwoChallengeClock } from './figures-escalation'

// ------------------------------------------------------------------------------
// the two-challenge rule, CUS next to SBAR and DESC, and a practice drill
// ------------------------------------------------------------------------------
export function TwoChallengeSection() {
  return (
    <Section id="two-challenge" title="The two-challenge rule: what to do after the second no">
      <p>
        CUS tells you what to say. The <ExtLink href={SRC.rule}>two-challenge rule</ExtLink> tells you how long to keep saying it. In AHRQ’s
        words it is your responsibility as the challenger to voice the concern at least two times so it has been heard. If the outcome is
        still not acceptable, you take a stronger course of action: the supervisor, then up the chain of command if needed, and you tell the
        whole team that more input has been sought.
      </p>
      <p>
        The rule binds the other side too. The person being challenged must acknowledge the concern rather than ignore it, and any team
        member may stop the line for an essential safety breach. That is worth saying in orientation, out loud, to physicians as well as
        nurses. A nurse who reaches “this is a safety issue” is not being difficult. They are doing what the tool asks.
      </p>
      <TwoChallengeClock />
      <p>Four habits keep the escalation clean:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Count your challenges.</strong> Two clear attempts, each with a fact. Five vague ones do not add up to two.
        </li>
        <li>
          <strong>Go to the charge nurse with the facts, not the feeling.</strong> “I’ve raised the dose twice; his home dose is 25 and the order
          is 250” gets action. “Dr. Lane is being difficult” starts a different conversation.
        </li>
        <li>
          <strong>Tell the team.</strong> The rule asks for it, and it stops a colleague from giving the held dose while you are on the phone.
        </li>
        <li>
          <strong>Record it as your policy requires.</strong> Times, who you spoke to and what was decided, in neutral words.
        </li>
      </ul>
    </Section>
  )
}

export function CusVsSbarSection() {
  return (
    <Section id="cus-vs-sbar" title="CUS vs SBAR (and where DESC fits)">
      <p>
        The three TeamSTEPPS tools are easy to mix up because they all involve telling someone something they may not want to hear. They do
        different jobs:
      </p>
      <DataTable
        columns={['Tool', 'Use it for', 'Sounds like']}
        rows={[
          ['SBAR', 'Reporting a change and making a request', '“This is Ana on 5 North. Mr. Patel is newly confused. I’d like you to see him in 30 minutes.”'],
          ['CUS', 'A concern that has been brushed off, in the moment', '“I’m uncomfortable. This is a safety issue.”'],
          ['DESC', 'Interpersonal conflict, such as hostile behavior, talked through in a private place', 'Describe, Express, Suggest, Consequences'],
        ]}
        note={
          <>
            Tool names and uses from AHRQ TeamSTEPPS, including its <ExtLink href={SRC.desc}>DESC tool page</ExtLink>; example lines written for
            this post.
          </>
        }
      />
      <p>
        In practice SBAR and CUS often live in the same phone call. The nurse gives a clean SBAR, the reply is “it can wait,” and the call turns
        into CUS. If your nurses already practice SBAR, add one pushback that will not budge and you have a CUS drill. Our{' '}
        <Link href="/blog/sbar-role-play-scenarios" className={LINK}>
          SBAR role play scenarios
        </Link>{' '}
        give the physician a card with that pushback written in.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice CUS: a 15-minute drill with pass marks">
      <p>
        Knowing the three words is not the hard part. In a{' '}
        <ExtLink href={SRC.raemer}>randomized study of 71 practicing anesthesiologists (2016)</ExtLink>, a 50-minute workshop on speaking up
        made no significant difference to what they did in a simulated case afterward. The hurdles they named were uncertainty about the issue,
        familiarity with the person, respect for experience and fear of repercussions. One enabler they named was having a speaking-up rubric,
        which is what CUS is.
      </p>
      <p>
        Practice with feedback does better. A <ExtLink href={SRC.chen}>2023 meta-analysis of assertive communication training</ExtLink> for
        nurses and nursing students (11 studies, 1,299 participants) found that speaking up about medical errors rose from 38% of
        opportunities before training to 78% after. So run it as a drill, not a lecture:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Briefing, 2 minutes.</strong> Pick one case from the deck above. The educator or a charge nurse plays the prescriber, with one
          pushback line and one rule: do not give in before the S line.
        </li>
        <li>
          <strong>Each round, about 4 minutes.</strong> One minute to read the case, a call of up to two minutes while a third person scores it,
          and one minute of debrief against the pass marks below.
        </li>
        <li>
          <strong>Three rounds,</strong> swapping roles so everyone plays the nurse once. About 14 minutes in all.
        </li>
      </ol>
      <DataTable
        columns={['Pass mark', 'Heard as']}
        rows={[
          ['The concern names a fact in the first sentence', '“The order says 250, and his home dose is 25.”'],
          ['The second challenge adds a new fact, not a repeat', '“His pressure is 100 over 60.”'],
          ['The nurse uses the word “safety” out loud', '“This is a safety issue.”'],
          ['The S line names what is being held', '“I’m holding the dose.”'],
          ['If unresolved, the next person is named', '“I’m calling the charge nurse now.”'],
        ]}
        note="House pass marks written for this post, built on AHRQ’s CUS and two-challenge steps."
      />
      <p>
        Swap the person playing the prescriber often. Nurses who can say “safety” to a friendly educator still freeze in front of someone
        senior and sharp, and that is the version worth rehearsing. Our{' '}
        <Link href="/blog/nurse-communication-skills-training" className={LINK}>
          nurse communication skills guide
        </Link>{' '}
        puts CUS alongside SBAR, I-PASS and the repeat-back in a single training plan.
      </p>
      <Disclosure />
      <p>
        Between sessions, nurses can rehearse alone against an AI prescriber. Tough Tongue AI, made by the team behind Training Labs, lets an
        educator turn a case card into a voice role play where the prescriber pushes back twice and the call is scored on the five pass marks.
        Plans start with <ExtLink href={SRC.ttai}>25 free minutes, then $20 a month for 150 minutes</ExtLink> (December 2026). A colleague
        playing the prescriber is still the better first round, because the debrief is where most of the learning happens.
      </p>
    </Section>
  )
}
