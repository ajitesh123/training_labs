import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { SCENARIOS } from './data'
import { ScenarioDeck } from './figures-deck'
import { EvidencePanels, SessionRotation } from './figures-session'

// ------------------------------------------------------------------------------
// why model scripts fall short, the session, the ten scenarios
// ------------------------------------------------------------------------------
export function WhyScriptsFailSection() {
  return (
    <Section id="why-scripts-fail" title="Why reading model SBAR scripts is not enough">
      <p>
        Search for SBAR practice scenarios and you will find good model answers. <ExtLink href={SRC.wahero}>Wahero Health Institute
        (November 2026)</ExtLink> prints eight calls with what assessors listen for, and{' '}
        <ExtLink href={SRC.nursingCom}>NURSING.com</ExtLink> walks through cases to pause and answer. What they print is the nurse’s half.
        The physician says nothing, so the practice becomes a recital: the student reads a complete report to someone who will accept any
        report.
      </p>
      <p>
        Real calls do not work that way. In a <ExtLink href={SRC.phoneTrial}>2013 randomized trial of simulated after-hours calls</ExtLink>,
        nurses often left out background details. When they did, physicians asked the question that drew the detail out in only 6% of the
        calls made with an SBAR form and 16% of the others. A form alone did not fix it. The physician will not rescue a call, so the practice should not either.
      </p>
      <p>Short, structured practice does change what people say, at least in simulation:</p>
      <EvidencePanels />
      <p>
        A <ExtLink href={SRC.review2023}>2023 review of 12 studies of SBAR simulation for nursing students</ExtLink> found clearer
        communication in six of them, with mixed results on confidence and critical thinking. The caution comes from a{' '}
        <ExtLink href={SRC.fidelity}>2021 review of 28 studies</ExtLink>: large gains showed up mostly in classrooms and smaller ones at the
        bedside. The gap between the two is pressure, a busy physician who pushes back, which is the part a role play can add.
      </p>
    </Section>
  )
}

export function SessionSection() {
  return (
    <Section id="session" title="How to run an SBAR role play in 20 minutes">
      <p>
        Groups of three work best: a nurse, a physician and an observer, rotating so everyone makes one call. Each person gets two cards for
        their round. The nurse’s card holds the patient facts, including one that is easy to skip. The physician’s card holds a first reply,
        a pushback and one rule: do not ask for the missing fact.
      </p>
      <SessionRotation />
      <p>Three rules keep the session honest:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Back to back, eyes off.</strong> Seat the nurse and physician back to back, or on two phones in different rooms. Real calls
          have no faces to read.
        </li>
        <li>
          <strong>The physician plays the card, not the teacher.</strong> If the nurse leaves a fact out, the physician gives the order on
          the card for that case and ends the call.
        </li>
        <li>
          <strong>Debrief with the observer’s marks first.</strong> Two minutes: which marks passed, which did not, and the one sentence to
          say differently. Then the nurse states it again, out loud.
        </li>
      </ul>
      <p>
        Before the call, give the nurse 60 seconds with the chart, the way the <ExtLink href={SRC.ihi}>IHI SBAR toolkit</ExtLink> asks nurses
        to prepare: assess the patient yourself, know the admitting diagnosis, and have recent vital signs, medications, allergies and code
        status in front of you. Choosing what to say is the skill being practiced.
      </p>
    </Section>
  )
}

export function ScenariosSection() {
  return (
    <Section id="scenarios" title="10 SBAR role play scenarios, with both sides of the call">
      <p>
        Each scenario below is a common reason a nurse picks up the phone. Each hides one fact on the nurse’s card that changes the
        physician’s order, and each has one pass mark specific to the case on top of the five general marks below. Try a few in the deck:
        flip the toggle to see what the physician orders when the nurse leaves the fact out.
      </p>
      <ScenarioDeck />
      <DataTable
        columns={['#', 'Scenario', 'The fact that is easy to skip', 'Physician’s first reply']}
        rows={SCENARIOS.map((s) => [String(s.id), s.title, s.skip, s.firstReply])}
        note="Practice cases written for this post, not clinical guidance. Swap in your unit’s cases, drug names and escalation pathway."
      />
      <p>
        Scenarios 3 and 10 are the ones to run first with new graduates. The first tests whether the problem comes before the history when
        the physician does not know the patient. The last tests the read-back, the one step a nurse can still use to catch an error after
        the physician has decided. For the harder calls that follow a death or a poor prognosis, see{' '}
        <Link href="/blog/deliver-bad-news-over-the-phone" className={LINK}>
          how to deliver bad news over the phone
        </Link>
        .
      </p>
    </Section>
  )
}
