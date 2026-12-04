import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { CusStairs } from './figures-cus'
import { DelegationLoop } from './figures-loop'
import { UnitPracticePlan } from './figures-plan'

// ------------------------------------------------------------------------------
// delegation, speaking up, courses, unit plan
// ------------------------------------------------------------------------------
export function DelegationSection() {
  return (
    <Section id="delegation" title="Delegating to an aide: close the loop">
      <p>
        Delegation is the conversation that rarely gets trained, because it is so short. The{' '}
        <ExtLink href={SRC.delegation}>national guidelines for nursing delegation</ExtLink> list “right directions
        and communication” as one of five rights. The nurse says what data to collect, how, and when to report it.
        The person taking the task asks questions and agrees to it.
      </p>
      <DelegationLoop />
      <p>
        The first version sounds friendlier, and it leaves the aide to guess what “keep an eye on” means. The
        second takes about ten seconds longer. The limit matters most: “call me if the top number is under 100”
        turns a task into an early warning. <ExtLink href={SRC.loop}>Closed-loop communication</ExtLink> ends with
        the sender confirming that what came back was right, so listen to the repeat-back instead of walking away
        during it.
      </p>
    </Section>
  )
}

export function SpeakingUpSection() {
  return (
    <Section id="speaking-up" title="Speaking up: three sentences to have ready">
      <p>
        <ExtLink href={SRC.cus}>CUS</ExtLink> gives a nurse three signal phrases in rising order: I’m{' '}
        <strong>concerned</strong>, I’m <strong>uncomfortable</strong>, this is a <strong>safety</strong> issue.
        They work like a warning label. If the whole team knows them, nobody has to work out from your tone how
        serious you are.
      </p>
      <p>
        On paper this looks easy. In the moment, the first reply is often a brush-off, and that is where most
        people stop. Press through it below.
      </p>
      <CusStairs />
      <p>
        Notice that each line adds a fact. Repeating “are you sure?” three times is nagging. Adding the allergy,
        then the reaction, then the action you are taking is a case. AHRQ’s{' '}
        <ExtLink href={SRC.twoChallenge}>two-challenge rule</ExtLink> makes it your responsibility to voice the
        concern at least twice, and it gives the other person a duty as well: to acknowledge it. That is why the
        drill works best with physicians in the room. They need practice at hearing “safety” and stopping.
      </p>
      <p>
        Anger is a different problem and needs different words. Our guide to{' '}
        <Link href="/blog/de-escalation-training-healthcare-workers" className={LINK}>
          de-escalation training for healthcare workers
        </Link>{' '}
        covers conversations that are heating up.
      </p>
    </Section>
  )
}

export function CoursesSection() {
  return (
    <Section id="courses" title="Communication courses for nurses, with prices">
      <p>
        We read these pages on December 4, 2026. The column to look at is the last one. Contact hours are easy to
        buy. Being made to say it out loud, with feedback, is what you pay for at the other end of the table.
      </p>
      <DataTable
        columns={['Course', 'Price', 'Length', 'Live practice listed?']}
        rows={[
          [<ExtLink key="t" href={SRC.teamstepps}>AHRQ TeamSTEPPS 3.0</ExtLink>, 'Published on AHRQ’s site', 'Modular curriculum', 'Materials for running your own'],
          [<ExtLink key="c" href={SRC.colibri}>Colibri, communication and team building</ExtLink>, '$19', '4 contact hours', 'No'],
          [<ExtLink key="n" href={SRC.nurseCom}>Nurse.com, SBAR</ExtLink>, '$25, or included from $39.99 a year', '0.5 contact hours', 'No'],
          [<ExtLink key="m" href={SRC.medbridge}>Medbridge, Communication Essentials for Nursing</ExtLink>, '$100', '38 minutes of video plus assessment', 'No'],
          [<ExtLink key="d" href={SRC.decoded}>Nurse Decoded, clinical communication and documentation</ExtLink>, '$149', 'Self-paced, 6 months’ access', 'Scenario activities online'],
          [<ExtLink key="u" href={SRC.uea}>University of East Anglia, advanced skills</ExtLink>, '£500 (2025/26)', '2 days', 'Yes, recorded role play'],
          [<ExtLink key="l" href={SRC.loros}>LOROS, advanced skills</ExtLink>, '£650', '2 days', 'Yes, with actors and video'],
          [<ExtLink key="h" href={SRC.hospice}>St Michael’s Hospice, advanced skills</ExtLink>, '£695', '2 days, up to 8 people', 'Yes, with actors'],
        ]}
        note="The three UK courses are for experienced registered practitioners and lean toward patient and family conversations."
      />
      <p>
        A weak plan buys a $25 module for every nurse and calls it done. A stronger plan uses the module for the
        framework, then spends the same amount of time on the floor running the conversation. For a unit of 30,
        the module costs $750. The practice costs ten minutes at huddle.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A 12-week communication plan for one unit">
      <p>
        Four conversations, three rounds. The first round is plain, so people learn the shape. The second adds the
        interruptions a real shift has. The third adds a twist, because real calls rarely follow the script.
      </p>
      <UnitPracticePlan />
      <p>
        Keep score lightly. One observer, one question per drill: did the request, the repeat-back or the safety
        line actually get said? Yes or no. If you want levels instead, our{' '}
        <Link href="/blog/sales-role-play-rubric" className={LINK}>
          role play rubric template
        </Link>{' '}
        was written for sales teams, but the method of describing levels you can hear carries over directly.
      </p>
      <p>
        Two people per drill is the usual limit at huddle, so most of a 30-nurse unit only watches. That is where
        solo practice helps, with a colleague on break, or with software.
      </p>
      <Disclosure />
      <p>
        In <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, a nurse educator can write a physician who cuts in
        after one sentence, or a colleague who forgets a task, and every nurse can run it alone and get scored on
        the same yes-or-no items. It starts with 25 free minutes, and the Business plan is $299 a month for 15
        seats and 2,990 minutes (December 2026). It will not replace a charge nurse listening to a real call. It
        does mean the first attempt happens somewhere safe. Use invented patients, never real ones.
      </p>
    </Section>
  )
}
