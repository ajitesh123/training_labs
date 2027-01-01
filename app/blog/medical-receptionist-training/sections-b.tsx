import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { DataTable, Disclosure, ExtLink } from '@/components/blog/post/prose'
import { LINK, SRC } from './content'
import { FastingEvidence, TrainingPlanCost } from './figures-plan'

// ------------------------------------------------------------------------------
// prep instructions, the desk itself, the two-week plan, practice
// ------------------------------------------------------------------------------
export function PrepSection() {
  return (
    <Section id="prep" title="Prep instructions: say it exactly, then ask for it back">
      <p>
        Receptionists give more clinical instructions than anyone admits: fasting before bloods, what to bring, how early to
        arrive. When those instructions are vague, patients fill the gap with guesses. In a{' '}
        <ExtLink href={SRC.croatia}>2013 survey of 150 outpatients in Croatia</ExtLink>, 39% knew the correct definition of
        fasting, 52% had received no instructions at all, and 60% arrived properly prepared. In a{' '}
        <ExtLink href={SRC.zenica}>2019 survey of 200 outpatients in Zenica</ExtLink>, Bosnia and Herzegovina, 17.5% knew the
        definition and 37.5% arrived prepared. Of those who had been told to fast at all, only 5.2% heard it from the laboratory; 29% of all patients had it from family or other patients.
      </p>
      <FastingEvidence />
      <p>
        The encouraging part is how little it takes to fix. In a{' '}
        <ExtLink href={SRC.cork}>randomized trial at Cork University Hospital</ExtLink>, 200 outpatients were assigned as they
        booked their appointment. Those told on the phone to fast for exactly 12 hours were far more likely to fast (99% against
        16%) and to fast the full 12 hours (51% against 7%). One clear sentence at booking did the work.
      </p>
      <p>
        So script it. Weak: “Don’t eat before you come in.” Strong: “I’ll read you the lab’s sheet. Nothing to eat after 8
        tonight. Water is fine, and take your usual tablets unless your doctor told you otherwise. What time will you stop
        eating?” The last question is teach-back, which The Doctors Company recommends for confirming a patient understood a
        message. The receptionist reads the instruction the lab or clinician wrote. They do not decide how long someone fasts.
      </p>
    </Section>
  )
}

export function DeskSection() {
  return (
    <Section id="desk" title="At the desk: check-in, the waiting room and the upset patient">
      <p>
        The in-person side has its own privacy line. HHS says offices may use{' '}
        <ExtLink href={SRC.hhsSignIn}>sign-in sheets and call out names</ExtLink> in the waiting room, as long as the
        information is limited. Its example: a sign-in sheet may not show the medical problem the patient came for. The same
        logic applies to what is said across the counter. Ask for the reason for a visit on a form or at a lower voice, never
        loudly to a full room.
      </p>
      <p>Four desk moments deserve a script and a run-through in the first week:</p>
      <DataTable
        columns={['Moment', 'Weak reply', 'Passing reply', 'Pass marks']}
        rows={[
          ['Patient arrives 20 minutes late', '“You’re late, you’ll have to rebook.”', '“I’m glad you made it. Let me check with Dr. Lee whether she can still see you today, or find the next time.”', 'No blame; checks with clinician; offers two options'],
          ['Insurance card has changed', '“This isn’t on file, I can’t check you in.”', '“Thanks. I’ll scan the new card now so your visit is billed correctly. It takes a minute.”', 'Explains why; does it now; keeps the visit'],
          ['Patient says the reason aloud in a full room', '“Sorry, what was that about your rash?”', '“Thank you. You can write the details on this form, and the nurse will go through them with you.”', 'Lowers the detail; moves it to a form'],
          ['Patient is angry about the wait', '“Everyone is waiting.”', '“You’ve waited 40 minutes and that’s frustrating. Dr. Lee is running 20 minutes late. Would you like to wait or rebook?”', 'Names the wait; gives a real number; offers a choice'],
        ]}
        note="Example scripts. Adapt the wording to your practice policy."
      />
      <p>
        If a waiting-room conversation turns hostile, see our guide to{' '}
        <Link href="/blog/de-escalation-training-healthcare-workers" className={LINK}>
          de-escalation training for healthcare workers
        </Link>{' '}
        for the steps and when to call for help.
      </p>
    </Section>
  )
}

export function PlanSection() {
  return (
    <Section id="plan" title="A two-week medical receptionist training plan">
      <p>
        Two weeks is enough to get a new receptionist safe on the phones if the time goes on practice rather than watching:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          <strong>Days 1 and 2, shadow.</strong> Listen in beside your best receptionist. Learn the scheduling system, the
          red-flag card and the identity check.
        </li>
        <li>
          <strong>Days 3 to 5, role play.</strong> Rehearse the six calls in this guide (emergency, results, family caller,
          voicemail, prep instruction, upset patient) until each passes its marks twice in a row.
        </li>
        <li>
          <strong>Days 6 to 8, live with a listener.</strong> Take real calls while a supervisor listens, with a five-minute
          debrief at lunch and close.
        </li>
        <li>
          <strong>Days 9 and 10, sign-off.</strong> A manager plays mock callers, one per call type, unannounced. The Doctors
          Company suggests mock callers as a quality check; here they are the exam.
        </li>
      </ol>
      <TrainingPlanCost />
      <p>
        At the defaults, the plan costs about $2,240 in paid hours, most of it the new hire’s own wage. If time is short,
        protect the role-play days: they are the cheapest hours in the plan and the ones that prevent expensive mistakes.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice the calls without a patient on the line">
      <p>
        The Doctors Company recommends role plays and simulations for challenging calls, reviewed at least yearly. Make it a
        weekly habit instead:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Pairs at the start of a shift.</strong> Ten minutes, two calls each. One plays the caller from a card with a
          hidden detail (the chest pain is mentioned only at the end), the other answers. Swap.
        </li>
        <li>
          <strong>Score with three marks per call.</strong> For the emergency call: asked before hold, gave the 911 line word
          for word, did not book. For results: checked identity, gave status only, booked a time.
        </li>
        <li>
          <strong>Repeat the one that failed.</strong> A call passes when it passes twice running. The first pass is often luck.
        </li>
      </ul>
      <p>
        Colleagues tire of playing callers, and new hires often start on shifts when nobody is free. An AI caller fills that
        gap. In{' '}
        <ExtLink href={SRC.ttai}>Tough Tongue AI</ExtLink>, a practice manager can build a caller from their own red-flag card
        and scripts, and a new receptionist can run the chest-pain call or the insistent relative as often as they need, with
        the transcript scored against your marks. Plans start with 25 free minutes, then $20 a month for 150 minutes (pricing
        page, January 2027). The same approach works for{' '}
        <Link href="/blog/patient-communication-training" className={LINK}>
          patient communication training
        </Link>{' '}
        with clinicians.
      </p>
      <Disclosure />
    </Section>
  )
}
