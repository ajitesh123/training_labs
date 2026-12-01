import Link from 'next/link'
import { Section } from '@/components/blog/post/post-shell'
import { Disclosure, ExtLink } from '@/components/blog/post/prose'
import { SRC } from './content'
import { DisclosureClock, SeriousIllnessEvidence } from './figures-evidence'

const LINK = 'text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal'

// ------------------------------------------------------------------------------
// refusals and requests, errors, goals of care, practice
// ------------------------------------------------------------------------------
export function RefusalsSection() {
  return (
    <Section id="refusals" title="When a patient refuses, or asks for something you won’t give">
      <p>
        These two look opposite but go wrong the same way: the clinician repeats the medical
        reasoning, louder. PracticeLink’s advice is to find the point of disagreement before trying
        to resolve it. Is the patient questioning the diagnosis, the evidence, the risks, the cost,
        your motives, or a bad experience from years ago? “What part of this concerns you most?”
        usually tells you which.
      </p>
      <p>
        For a refusal, the <ExtLink href={SRC.pharmj}>Pharmaceutical Journal’s “five A’s”</ExtLink>{' '}
        end with a step clinicians find hard: accept the patient’s decision, once you are sure they
        understand the risks and benefits, without judging them. VitalTalk’s{' '}
        <ExtLink href={SRC.conflicts}>conflict guide</ExtLink> suggests naming a shared interest
        (“we both want you walking again”) and, where it fits, proposing a trial for a set period
        with a clear marker of whether it is working.
      </p>
      <p>
        For a request you will not grant, AHRQ’s{' '}
        <ExtLink href={SRC.antibiotics}>one-page guide on antibiotic decisions</ExtLink> gives a
        sequence that works well beyond antibiotics. Patients want to feel heard (repeat back their
        main concern), feel their feelings validated, get something that will make them feel better
        (specific symptom relief, framed as good news that they do not need the antibiotic), and know
        when they should improve and when to come back. AHRQ’s{' '}
        <ExtLink href={SRC.antibioticsTele}>telemedicine facilitator guide</ExtLink> adds two things
        not to say: do not play down the symptoms, and do not criticize another clinician who
        prescribed antibiotics before.
      </p>
    </Section>
  )
}

export function ErrorsSection() {
  return (
    <Section id="errors" title="How to tell a patient something went wrong">
      <p>
        Error disclosure is the conversation clinicians most often soften until it says nothing.{' '}
        <ExtLink href={SRC.psnet}>AHRQ’s PSNet primer (September 2024)</ExtLink> notes that most
        physicians agree harmful errors should be fully disclosed, yet many “choose their words
        carefully” in practice and never clearly explain the error. It also reports that the
        University of Michigan, an early adopter of early disclosure, saw fewer malpractice lawsuits
        and lower litigation costs afterward.
      </p>
      <p>
        AHRQ’s <ExtLink href={SRC.candorGuide}>CANDOR toolkit</ExtLink> sets the timing and the{' '}
        <ExtLink href={SRC.candorChecklist}>disclosure checklist</ExtLink> sets the content:
      </p>
      <DisclosureClock />
      <p>
        Two details in the checklist are where weak disclosures fail. The first is guessing: explain
        only what is known, and say plainly when you do not know yet and how you will find out. The
        second is blame: describe your own role and avoid pointing at colleagues or “the system.” The{' '}
        <ExtLink href={SRC.gponline}>Medical Defence Union’s advice in GPonline (February 2025)</ExtLink>{' '}
        makes the same point about apologies. “I am sorry, I should have chased that result myself”
        carries weight. “I am sorry if you feel upset, but no lasting harm was done” does not, because
        the second half cancels the first.
      </p>
    </Section>
  )
}

export function GoalsOfCareSection() {
  return (
    <Section id="goals-of-care" title="Talking about goals of care with patients and families">
      <p>
        When an illness is getting worse, the hardest question is not about treatment. It is about
        what the person wants their remaining time to be for. VitalTalk’s{' '}
        <ExtLink href={SRC.remap}>REMAP talking map</ExtLink> gives five signposts:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        <li><strong>Reframe</strong> why the current plan is no longer working (“We’re in a different place”).</li>
        <li><strong>Expect emotion</strong> and respond to it before moving on.</li>
        <li><strong>Map the future:</strong> ask what is most important now, and what worries them.</li>
        <li><strong>Align</strong> by saying back the values you heard.</li>
        <li><strong>Plan</strong> treatments that match those values, and say why.</li>
      </ol>
      <p>
        Ariadne Labs’ <ExtLink href={SRC.sicg}>Serious Illness Conversation Guide (updated May 2023)</ExtLink>{' '}
        covers the same ground with patient-tested questions about goals, worries, sources of
        strength and trade-offs, and asks how much the people closest to the patient know about
        their wishes. Its reference guide sets a useful bar: the clinician should talk less than half
        the time. The evidence behind the wider program is unusually strong for a communication
        tool.
      </p>
      <SeriousIllnessEvidence />
      <p>
        With families, the same steps apply with one addition from the Michigan guide: check that
        the right people are in the room before you start, and know who makes decisions. When a
        family asks for “everything,” resist answering with a list of procedures. Ask what
        “everything” would be for. The answer is usually a value, such as not wanting their mother
        to suffer or to be alone, that you can plan around.
      </p>
    </Section>
  )
}

export function PracticeSection() {
  return (
    <Section id="practice" title="How to practice difficult conversations before they happen">
      <p>
        These are skills, not traits, and they improve with rehearsal. PSNet reports some evidence
        that formal error disclosure training improves physicians’ comfort, and Ariadne Labs says its
        conversation guide has been used to train more than 28,000 clinicians. Reading a framework
        does not build the reflex, though. The first sentence has to be said out loud, several times,
        to someone who reacts.
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li><strong>Script the first sentence</strong> for each of the six conversations and keep it where you will see it.</li>
        <li><strong>Role-play with a colleague</strong> for ten minutes, swapping roles, and give feedback on four things: named the emotion, paused, checked understanding, closed with a plan.</li>
        <li><strong>Use standardized patients</strong> for the high-stakes ones, such as error disclosure, if your institution runs a simulation center.</li>
        <li><strong>Rehearse alone with an AI patient</strong> when no partner is free, especially the night before a talk you are dreading.</li>
      </ul>
      <Disclosure />
      <p>
        The last option is the one Tough Tongue AI, which publishes Training Labs, was built for. You
        can set up an AI patient or relative from your own cases (an angry son in the waiting room, a
        patient refusing insulin), speak to them by voice, and get feedback scored against your own
        checklist. Plans start at $20 a month for 150 minutes, with 25 free minutes to try, per its{' '}
        <ExtLink href={SRC.ttai}>pricing page (December 2026)</ExtLink>. It is a rehearsal tool, not
        a replacement for supervised feedback from experienced colleagues. If you are wondering
        whether an AI voice feels real enough to practice with, our explainer on{' '}
        <Link href="/blog/voice-ai-latency" className={LINK}>
          voice AI latency
        </Link>{' '}
        covers what to test.
      </p>
    </Section>
  )
}
